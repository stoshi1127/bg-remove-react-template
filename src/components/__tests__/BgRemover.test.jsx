import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { upload } from '@vercel/blob/client';
import BgRemover from '../BgRemover';

jest.mock('@vercel/blob/client', () => ({ upload: jest.fn() }));
jest.mock('@vercel/blob', () => ({}));
jest.mock('next/link', () => ({ passHref, ...props }) => <a {...props} />);

test('keeps the selected image when viewing Pro limits and hides the fixed action while the dialog is open', async () => {
  const dialogPrototype = HTMLDialogElement.prototype;
  const originalShowModal = dialogPrototype.showModal;
  const originalClose = dialogPrototype.close;
  const originalCreateImageBitmap = window.createImageBitmap;
  const info = jest.spyOn(console, 'info').mockImplementation(() => {});

  dialogPrototype.showModal = function () { this.open = true; };
  dialogPrototype.close = function () { this.open = false; };
  window.createImageBitmap = jest.fn(async () => ({ width: 4000, height: 3000, close: jest.fn() }));

  try {
    const { container } = render(
      <>
        <BgRemover />
        <section id="pro">料金・プラン</section>
      </>,
    );
    const upload = container.querySelector('input[type="file"][multiple]');
    const file = new File(['image'], 'selected.png', { type: 'image/png' });
    fireEvent.change(upload, { target: { files: [file] } });

    const notifyIntersection = IntersectionObserver.mock.calls.at(-1)[0];
    act(() => notifyIntersection([{ isIntersecting: false }]));
    const processingButtons = screen.getAllByRole('button', { name: /背景を透過する/ });
    expect(processingButtons).toHaveLength(2);
    fireEvent.click(processingButtons[1]);

    const dialog = await screen.findByRole('dialog', { name: '1枚が無料プランの上限を超えています' });
    expect(within(dialog).getByRole('button', { name: '圧縮して無料で続ける' })).toBeEnabled();
    expect(screen.getAllByRole('button', { name: /背景を透過する/ })).toHaveLength(1);

    const proLink = within(dialog).getByRole('link', { name: 'Proの上限を見る' });
    expect(proLink).toHaveAttribute('href', '#pro');
    fireEvent.click(proLink);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByText('selected.png')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /背景を透過する/ })).toHaveLength(2);
  } finally {
    cleanup();
    dialogPrototype.showModal = originalShowModal;
    dialogPrototype.close = originalClose;
    window.createImageBitmap = originalCreateImageBitmap;
    info.mockRestore();
  }
});

test('opens the individual refinement modal from a finished result', async () => {
  const { Image, createImageBitmap, fetch, scrollTo } = window;
  const canvasContext = HTMLCanvasElement.prototype.getContext;
  const context = canvasContext.getMockImplementation();
  jest.useFakeTimers();

  window.Image = class {
    width = 2;
    height = 2;
    naturalWidth = 2;
    naturalHeight = 2;
    set src(_) {
      queueMicrotask(() => this.onload?.());
    }
  };
  window.createImageBitmap = jest.fn(async () => ({ width: 2, height: 2, close: jest.fn() }));
  window.scrollTo = jest.fn();
  window.fetch = jest.fn(async () => ({
    ok: true,
    headers: new Headers({ 'Content-Type': 'application/json' }),
    json: async () => ({ outputUrl: 'blob:transparent', contentType: 'image/png', processingMode: 'standard' }),
  }));
  upload.mockResolvedValue({ url: 'https://example.test/source.png' });
  canvasContext.mockImplementation(() => ({
    ...context(),
    clearRect: jest.fn(),
    getImageData: () => ({ data: new Uint8ClampedArray(16) }),
  }));

  try {
    const { container } = render(<BgRemover />);
    const file = new File(['image'], 'selected.png', { type: 'image/png' });
    fireEvent.change(container.querySelector('input[type="file"][multiple]'), { target: { files: [file] } });
    fireEvent.click(screen.getByRole('button', { name: /\b1:1$/ }));
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /背景を透過する/ }));
    });

    const edit = await screen.findByRole('button', { name: '切り抜きを修正' });
    edit.focus();
    fireEvent.click(edit);

    const dialog = screen.getByRole('dialog', { name: '切り抜きを修正' });
    expect(within(dialog).getByRole('button', { name: '透過' })).toBeVisible();
    expect(within(dialog).getByRole('button', { name: '復元' })).toBeVisible();
    expect(within(dialog).getByRole('button', { name: '修正を適用' })).toBeVisible();
    fireEvent.click(within(dialog).getByRole('button', { name: 'キャンセル' }));
    expect(screen.queryByRole('dialog', { name: '切り抜きを修正' })).not.toBeInTheDocument();
    expect(edit).toHaveFocus();
  } finally {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
    canvasContext.mockImplementation(context);
    Object.assign(window, { Image, createImageBitmap, fetch, scrollTo });
    upload.mockReset();
  }
});
