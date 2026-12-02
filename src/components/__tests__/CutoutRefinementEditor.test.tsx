import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CutoutRefinementEditor from '../CutoutRefinementEditor';

describe('CutoutRefinementEditor', () => {
  const props = {
    sourceImageUrl: 'blob:source',
    transparentImageUrl: 'blob:transparent',
    imageName: 'sample.png',
    onApply: jest.fn(),
    onCancel: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('shows the core refinement controls', () => {
    render(<CutoutRefinementEditor {...props} />);

    expect(screen.getByRole('dialog', { name: '切り抜きを修正' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '透過' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: '復元' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: '移動' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('slider', { name: 'ブラシサイズ' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '元に戻す' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'やり直す' })).toBeDisabled();
    expect(screen.getByRole('button', { name: '元画像' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: '修正を適用' })).toBeDisabled();
  });

  test('switches tools and closes from the cancel button', () => {
    render(<CutoutRefinementEditor {...props} />);

    fireEvent.click(screen.getByRole('button', { name: '復元' }));
    expect(screen.getByRole('button', { name: '復元' })).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByRole('button', { name: '移動' }));
    expect(screen.getByRole('button', { name: '移動' })).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByRole('button', { name: '元画像' }));
    expect(screen.getByRole('button', { name: '✓ 元画像' })).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByRole('button', { name: 'キャンセル' }));
    expect(props.onCancel).toHaveBeenCalledTimes(1);
  });

  test('closes with Escape', () => {
    render(<CutoutRefinementEditor {...props} />);
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(props.onCancel).toHaveBeenCalledTimes(1);
  });

  test('retains the canvas and display settings when ad eligibility changes or the ad is dismissed', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<CutoutRefinementEditor {...props} />);
    const canvas = screen.getByLabelText('切り抜き修正キャンバス');
    expect(screen.queryByRole('region', { name: '広告' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '表示を拡大' }));
    fireEvent.click(screen.getByRole('button', { name: '元画像' }));
    const onDismiss = jest.fn(() => rerender(<CutoutRefinementEditor {...props} />));
    rerender(<CutoutRefinementEditor {...props} sponsor={{ userPlan: 'free', onDismiss }} />);

    const close = screen.getByRole('button', { name: '広告を閉じる' });
    close.focus();
    await user.keyboard('{Enter}');

    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(props.onCancel).not.toHaveBeenCalled();
    expect(screen.queryByRole('region', { name: '広告' })).not.toBeInTheDocument();
    expect(screen.getByRole('region', { name: '切り抜き作業領域' })).toHaveFocus();
    expect(screen.getByLabelText('切り抜き修正キャンバス')).toBe(canvas);
    expect(screen.getByText(/^125%/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '✓ 元画像' })).toHaveAttribute('aria-pressed', 'true');
  });

  test('applies a brush stroke as a PNG blob', async () => {
    const originalImage = global.Image;
    class LoadedImage {
      naturalWidth = 100;
      naturalHeight = 80;
      crossOrigin = '';
      onload: null | (() => void) = null;
      onerror: null | (() => void) = null;
      set src(_: string) {
        Promise.resolve().then(() => this.onload?.());
      }
    }
    Object.defineProperty(global, 'Image', { configurable: true, value: LoadedImage });

    const context = {
      clearRect: jest.fn(),
      drawImage: jest.fn(),
      save: jest.fn(),
      restore: jest.fn(),
      beginPath: jest.fn(),
      arc: jest.fn(),
      fill: jest.fn(),
      moveTo: jest.fn(),
      lineTo: jest.fn(),
      stroke: jest.fn(),
      createPattern: jest.fn(() => ({ setTransform: jest.fn() })),
      globalCompositeOperation: 'source-over',
      lineCap: 'round',
      lineJoin: 'round',
      lineWidth: 1,
      strokeStyle: '',
      fillStyle: '',
    };
    (HTMLCanvasElement.prototype.getContext as jest.Mock).mockReturnValue(context);
    HTMLCanvasElement.prototype.setPointerCapture = jest.fn();
    HTMLCanvasElement.prototype.hasPointerCapture = jest.fn(() => true);
    HTMLCanvasElement.prototype.releasePointerCapture = jest.fn();
    HTMLCanvasElement.prototype.getBoundingClientRect = jest.fn(() => ({
      left: 0, top: 0, width: 100, height: 80, right: 100, bottom: 80, x: 0, y: 0, toJSON: () => ({}),
    }));

    try {
      render(<CutoutRefinementEditor {...props} />);
      await waitFor(() => expect(screen.queryByText('編集画面を準備しています…')).not.toBeInTheDocument());
      const canvas = screen.getByLabelText('切り抜き修正キャンバス');
      fireEvent.pointerDown(canvas, { pointerId: 1, clientX: 30, clientY: 30 });
      fireEvent.pointerMove(canvas, { pointerId: 1, clientX: 50, clientY: 40 });
      fireEvent.pointerUp(canvas, { pointerId: 1, clientX: 50, clientY: 40 });
      fireEvent.click(screen.getByRole('button', { name: '修正を適用' }));
      await waitFor(() => expect(props.onApply).toHaveBeenCalledTimes(1));
      expect(props.onApply.mock.calls[0][1]).toBe('erase');
    } finally {
      Object.defineProperty(global, 'Image', { configurable: true, value: originalImage });
    }
  });
});
