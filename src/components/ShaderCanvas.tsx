import React, { useEffect, useRef } from 'react';

interface ShaderCanvasProps {
  className?: string;
  speed?: number;
}

export const ShaderCanvas: React.FC<ShaderCanvasProps> = ({ className = 'w-full h-full', speed = 0.2 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animationFrameId: number;

    function syncSize() {
      if (!canvas) return;
      const w = canvas.clientWidth || 1280;
      const h = canvas.clientHeight || 720;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    syncSize();

    const gl = canvas.getContext('webgl') || (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
    if (!gl) return;

    const vs = `
      attribute vec2 a_position;
      varying vec2 v_texCoord;
      void main() {
        v_texCoord = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fs = `
      precision highp float;
      varying vec2 v_texCoord;
      uniform float u_time;
      uniform vec2 u_resolution;

      void main() {
          vec2 uv = v_texCoord;
          
          // Slow, elegant flowing liquid motion
          float wave = sin(uv.x * 3.0 + u_time * ${speed.toFixed(2)}) * 0.12;
          wave += cos(uv.y * 2.5 - u_time * ${(speed * 1.2).toFixed(2)}) * 0.08;
          
          // Luxury dark palette: Charcoal (#0B0B0B) to Deep Forest Green (#1F3B2D)
          vec3 color1 = vec3(0.043, 0.043, 0.043);
          vec3 color2 = vec3(0.122, 0.231, 0.176);
          vec3 goldTint = vec3(0.925, 0.760, 0.274) * 0.06;
          
          float mixFactor = smoothstep(0.2, 0.8, uv.y + wave);
          vec3 finalColor = mix(color1, color2, mixFactor * 0.6) + goldTint * sin(uv.x * 2.0 + u_time);
          
          // Subtle grain/noise for editorial texture
          float grain = fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453);
          finalColor += (grain - 0.5) * 0.02;

          gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    function createShader(type: number, src: string) {
      if (!gl) return null;
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    }

    const vertShader = createShader(gl.VERTEX_SHADER, vs);
    const fragShader = createShader(gl.FRAGMENT_SHADER, fs);
    if (!vertShader || !fragShader) return;

    const prog = gl.createProgram();
    if (!prog) return;

    gl.attachShader(prog, vertShader);
    gl.attachShader(prog, fragShader);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const pos = gl.getAttribLocation(prog, 'a_position');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_resolution');

    let startTime = performance.now();

    function render(t: number) {
      if (!gl || !canvas) return;
      syncSize();
      gl.viewport(0, 0, canvas.width, canvas.height);
      const elapsed = (t - startTime) * 0.001;
      if (uTime) gl.uniform1f(uTime, elapsed);
      if (uRes) gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animationFrameId = requestAnimationFrame(render);
    }

    animationFrameId = requestAnimationFrame(render);

    const handleResize = () => syncSize();
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [speed]);

  return <canvas ref={canvasRef} className={className} style={{ display: 'block' }} />;
};
