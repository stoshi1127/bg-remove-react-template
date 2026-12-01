import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import BgRemover from '../BgRemover';

jest.mock('@vercel/blob/client', () => ({ upload: jest.fn() }));
jest.mock('@vercel/blob', () => ({}));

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
