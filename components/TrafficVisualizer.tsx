
import React, { useEffect, useRef } from 'react';
import { BoundingBox } from '../types';

interface Props {
  imageUrl: string;
  detections: BoundingBox[];
}

const TrafficVisualizer: React.FC<Props> = ({ imageUrl, detections }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.src = imageUrl;
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      // Draw bounding boxes
      detections.forEach((det) => {
        const [ymin, xmin, ymax, xmax] = det.box_2d;
        
        // Gemini coordinates are 0-1000 scale
        const left = (xmin / 1000) * canvas.width;
        const top = (ymin / 1000) * canvas.height;
        const width = ((xmax - xmin) / 1000) * canvas.width;
        const height = ((ymax - ymin) / 1000) * canvas.height;

        ctx.strokeStyle = '#22c55e'; // green-500
        ctx.lineWidth = 4;
        ctx.strokeRect(left, top, width, height);

        // Label background
        ctx.fillStyle = '#22c55e';
        ctx.font = 'bold 16px Inter';
        const labelText = det.label.toUpperCase();
        const textWidth = ctx.measureText(labelText).width;
        ctx.fillRect(left, top - 25, textWidth + 10, 25);

        // Label text
        ctx.fillStyle = 'white';
        ctx.fillText(labelText, left + 5, top - 7);
      });
    };
  }, [imageUrl, detections]);

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-black shadow-lg">
      <canvas ref={canvasRef} className="max-w-full h-auto mx-auto" />
      <div className="absolute top-4 left-4 bg-slate-900/80 text-white px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md">
        PROCESSED FRAME
      </div>
    </div>
  );
};

export default TrafficVisualizer;
