import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Undo2 } from 'lucide-react';

interface BlurRegion {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface ReceiptPrivacyEditorProps {
  imageDataUrl: string;
  onApply: (imageDataUrl: string) => void;
  onCancel: () => void;
}

export function ReceiptPrivacyEditor({ imageDataUrl, onApply, onCancel }: ReceiptPrivacyEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const [regions, setRegions] = useState<BlurRegion[]>([]);
  const [selection, setSelection] = useState<BlurRegion | null>(null);
  const [dragging, setDragging] = useState(false);

  const draw = useCallback((nextRegions: BlurRegion[], activeSelection?: BlurRegion | null) => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context || !image) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    for (const region of nextRegions) {
      const blurred = document.createElement('canvas');
      blurred.width = Math.max(1, Math.round(region.width));
      blurred.height = Math.max(1, Math.round(region.height));
      const blurredContext = blurred.getContext('2d');
      if (!blurredContext) continue;
      blurredContext.filter = 'blur(12px)';
      blurredContext.drawImage(
        image,
        region.x,
        region.y,
        region.width,
        region.height,
        0,
        0,
        blurred.width,
        blurred.height
      );
      context.drawImage(blurred, region.x, region.y, region.width, region.height);
    }

    if (activeSelection) {
      context.fillStyle = 'rgba(86, 89, 232, 0.28)';
      context.fillRect(activeSelection.x, activeSelection.y, activeSelection.width, activeSelection.height);
      context.strokeStyle = '#FFFFFF';
      context.lineWidth = Math.max(2, canvas.width / 400);
      context.setLineDash([8, 5]);
      context.strokeRect(activeSelection.x, activeSelection.y, activeSelection.width, activeSelection.height);
      context.setLineDash([]);
    }
  }, []);

  useEffect(() => {
    setRegions([]);
    setSelection(null);
    const image = new Image();
    image.onload = () => {
      imageRef.current = image;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const scale = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight));
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      draw([]);
    };
    image.src = imageDataUrl;
    return () => {
      imageRef.current = null;
    };
  }, [draw, imageDataUrl]);

  const toPoint = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const bounds = canvas?.getBoundingClientRect();
    if (!canvas || !bounds) return null;
    return {
      x: Math.max(0, Math.min(canvas.width, ((event.clientX - bounds.left) / bounds.width) * canvas.width)),
      y: Math.max(0, Math.min(canvas.height, ((event.clientY - bounds.top) / bounds.height) * canvas.height)),
    };
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const point = toPoint(event);
    if (!point) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStartRef.current = point;
    setDragging(true);
    setSelection({ x: point.x, y: point.y, width: 0, height: 0 });
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragging || !dragStartRef.current) return;
    const point = toPoint(event);
    if (!point) return;
    const start = dragStartRef.current;
    const next = {
      x: Math.min(start.x, point.x),
      y: Math.min(start.y, point.y),
      width: Math.abs(point.x - start.x),
      height: Math.abs(point.y - start.y),
    };
    setSelection(next);
    draw(regions, next);
  };

  const handlePointerUp = () => {
    if (selection && selection.width > 12 && selection.height > 12) {
      const next = [...regions, selection];
      setRegions(next);
      draw(next);
    } else {
      draw(regions);
    }
    setDragging(false);
    setSelection(null);
    dragStartRef.current = null;
  };

  const apply = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    onApply(regions.length ? canvas.toDataURL('image/jpeg', 0.78) : imageDataUrl);
  };

  return (
    <div className="space-y-3">
      <p className="type-micro text-muted-foreground">Drag over any card number, account detail, or personal information to blur it. Redaction is optional; the receipt remains on this device.</p>
      <div className="max-h-[48vh] overflow-auto rounded-card border border-border bg-surface-2">
        <canvas
          ref={canvasRef}
          aria-label="Receipt privacy editor; drag to select details to blur"
          className="block h-auto w-full touch-none"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        />
      </div>
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => { setRegions([]); draw([]); }} disabled={!regions.length} className="min-h-[44px] flex-1 rounded-tile bg-surface-2 text-foreground type-label font-medium disabled:opacity-50 inline-flex items-center justify-center gap-2">
          <Undo2 className="h-4 w-4" /> Clear blur
        </button>
        <button type="button" onClick={onCancel} className="min-h-[44px] flex-1 rounded-tile bg-surface-2 text-foreground type-label font-medium">Cancel</button>
        <button type="button" onClick={apply} className="min-h-[44px] flex-1 rounded-tile bg-primary text-primary-foreground type-label font-semibold inline-flex items-center justify-center gap-2">
          <Check className="h-4 w-4" /> Use receipt
        </button>
      </div>
    </div>
  );
}
