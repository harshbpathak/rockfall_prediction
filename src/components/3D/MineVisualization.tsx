// import React, { useRef, useEffect } from 'react';
// import { useTheme } from '../../contexts/ThemeContext';
// import { AlertTriangle, Activity, MapPin } from 'lucide-react';

// interface MineVisualizationProps {
//   isSimplified?: boolean;
//   mineData?: any;
// }

// const MineVisualization: React.FC<MineVisualizationProps> = ({ isSimplified = false }) => {
//   const { isDark } = useTheme();
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;

//     const ctx = canvas.getContext('2d');
//     if (!ctx) return;

//     // Set canvas size
//     canvas.width = canvas.offsetWidth * devicePixelRatio;
//     canvas.height = canvas.offsetHeight * devicePixelRatio;
//     ctx.scale(devicePixelRatio, devicePixelRatio);

//     // Clear canvas
//     ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

//     // Draw mock 3D mine visualization
//     drawMineVisualization(ctx, canvas.offsetWidth, canvas.offsetHeight, isDark, isSimplified);
//   }, [isDark, isSimplified]);

//   const drawMineVisualization = (ctx: CanvasRenderingContext2D, width: number, height: number, isDark: boolean, simplified: boolean) => {
//     // Background
//     ctx.fillStyle = isDark ? '#1f2937' : '#f3f4f6';
//     ctx.fillRect(0, 0, width, height);

//     // Mine pit levels (terraced appearance)
//     const levels = simplified ? 3 : 5;
//     const colors = {
//       safe: isDark ? '#10b981' : '#059669',
//       caution: isDark ? '#f59e0b' : '#d97706', 
//       danger: isDark ? '#ef4444' : '#dc2626',
//       water: isDark ? '#3b82f6' : '#2563eb'
//     };

//     for (let i = 0; i < levels; i++) {
//       const levelHeight = (height * 0.7) / levels;
//       const levelWidth = width * 0.8 - (i * 30);
//       const x = (width - levelWidth) / 2;
//       const y = height * 0.15 + (i * levelHeight * 0.8);

//       // Determine risk level for coloring
//       let fillColor = colors.safe;
//       if (i === levels - 2) fillColor = colors.caution;
//       if (i === levels - 1) fillColor = colors.danger;

//       // Draw level
//       ctx.fillStyle = fillColor;
//       ctx.globalAlpha = 0.8;
//       ctx.fillRect(x, y, levelWidth, levelHeight * 0.6);

//       // Add gradient for 3D effect
//       const gradient = ctx.createLinearGradient(x, y, x + levelWidth, y + levelHeight * 0.6);
//       gradient.addColorStop(0, fillColor);
//       gradient.addColorStop(1, adjustColor(fillColor, -30));
//       ctx.fillStyle = gradient;
//       ctx.fillRect(x, y, levelWidth, levelHeight * 0.6);

//       ctx.globalAlpha = 1;
//     }

//     // Add water at bottom (if not simplified)
//     if (!simplified) {
//       const waterY = height * 0.75;
//       ctx.fillStyle = colors.water;
//       ctx.globalAlpha = 0.6;
//       ctx.fillRect(width * 0.1, waterY, width * 0.8, height * 0.2);
//       ctx.globalAlpha = 1;
//     }

//     // Add risk indicators
//     drawRiskIndicators(ctx, width, height, isDark, simplified);
//   };

//   const drawRiskIndicators = (ctx: CanvasRenderingContext2D, width: number, height: number, isDark: boolean, simplified: boolean) => {
//     ctx.font = '12px system-ui';
    
//     // Risk zones
//     const zones = [
//       { x: width * 0.3, y: height * 0.4, risk: 'Low', color: '#10b981' },
//       { x: width * 0.6, y: height * 0.5, risk: 'Medium', color: '#f59e0b' },
//       { x: width * 0.75, y: height * 0.65, risk: 'High', color: '#ef4444' }
//     ];

//     zones.forEach(zone => {
//       // Draw risk indicator dot
//       ctx.fillStyle = zone.color;
//       ctx.beginPath();
//       ctx.arc(zone.x, zone.y, 8, 0, 2 * Math.PI);
//       ctx.fill();

//       // Add pulsing effect for high risk
//       if (zone.risk === 'High') {
//         ctx.strokeStyle = zone.color;
//         ctx.globalAlpha = 0.5;
//         ctx.lineWidth = 2;
//         ctx.beginPath();
//         ctx.arc(zone.x, zone.y, 15, 0, 2 * Math.PI);
//         ctx.stroke();
//         ctx.globalAlpha = 1;
//       }

//       // Add label (if not simplified)
//       if (!simplified) {
//         ctx.fillStyle = isDark ? '#ffffff' : '#000000';
//         ctx.fillText(`${zone.risk} Risk`, zone.x + 15, zone.y + 5);
//       }
//     });
//   };

//   const adjustColor = (color: string, amount: number): string => {
//     const num = parseInt(color.replace('#', ''), 16);
//     const amt = Math.round(2.55 * amount);
//     const R = (num >> 16) + amt;
//     const G = (num >> 8 & 0x00FF) + amt;
//     const B = (num & 0x0000FF) + amt;
//     return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
//       (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
//       (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
//   };

//   return (
//     <div className={`relative w-full h-96 ${isDark ? 'bg-gray-900' : 'bg-gray-50'} rounded-lg border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
//       <div className="absolute top-4 left-4 z-10">
//         <div className="flex items-center space-x-2 mb-2">
//           <Activity className="h-5 w-5 text-blue-600" />
//           <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
//             {isSimplified ? 'Mine Overview' : '3D DEM Model'}
//           </span>
//         </div>
//         <div className="flex flex-col space-y-1 text-sm">
//           <div className="flex items-center space-x-2">
//             <div className="w-3 h-3 bg-green-500 rounded-full"></div>
//             <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>Low Risk</span>
//           </div>
//           <div className="flex items-center space-x-2">
//             <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
//             <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>Medium Risk</span>
//           </div>
//           <div className="flex items-center space-x-2">
//             <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
//             <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>High Risk</span>
//           </div>
//         </div>
//       </div>

//       {/* <canvas
//         ref={canvasRef}
//         className="w-full h-full rounded-lg"
//         style={{ width: '100%', height: '100%' }}
//       /> */}

//       {!isSimplified && (
//         <div className="absolute bottom-4 right-4">
//           <div className={`${isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} px-3 py-2 rounded-lg shadow-lg border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
//             <div className="flex items-center space-x-1 text-sm">
//               <MapPin className="h-4 w-4 text-blue-600" />
//               <span>Interactive Mode Active</span>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MineVisualization;

























// import React, { useEffect, useRef } from "react";
// import * as THREE from "three";
// import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

// const Mine3DDEM: React.FC = () => {
//   const mountRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     if (!mountRef.current) return;

//     // Scene, Camera, Renderer
//     const scene = new THREE.Scene();
//     scene.background = new THREE.Color("#0f172a"); // dark background
//     const camera = new THREE.PerspectiveCamera(
//       45,
//       mountRef.current.clientWidth / mountRef.current.clientHeight,
//       0.1,
//       1000
//     );
//     camera.position.set(50, 50, 80);

//     const renderer = new THREE.WebGLRenderer({ antialias: true });
//     renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
//     mountRef.current.appendChild(renderer.domElement);

//     // Controls (zoom, rotate, pan)
//     const controls = new OrbitControls(camera, renderer.domElement);
//     controls.enableDamping = true;
//     controls.dampingFactor = 0.05;
//     controls.rotateSpeed = 0.8;
//     controls.zoomSpeed = 1.2;

//     // Light
//     const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
//     scene.add(ambientLight);
//     const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
//     dirLight.position.set(50, 100, 50);
//     scene.add(dirLight);

//     // DEM Grid (mock pit data)
//     const width = 50;
//     const height = 50;
//     const geometry = new THREE.PlaneGeometry(100, 100, width - 1, height - 1);
//     geometry.rotateX(-Math.PI / 2);

//     // Elevation values
//     for (let i = 0; i < geometry.attributes.position.count; i++) {
//       const y = Math.sin(i / 5) * 5 - Math.random() * 3; // fake depth variation
//       geometry.attributes.position.setY(i, y);
//     }
//     geometry.computeVertexNormals();

//     // Risk coloring
//     const colors: number[] = [];
//     const pos = geometry.attributes.position;
//     for (let i = 0; i < pos.count; i++) {
//       const depth = pos.getY(i);
//       let color = new THREE.Color("#10b981"); // green = low
//       if (depth < -3) color = new THREE.Color("#f59e0b"); // yellow = medium
//       if (depth < -6) color = new THREE.Color("#ef4444"); // red = high
//       colors.push(color.r, color.g, color.b);
//     }
//     geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

//     const material = new THREE.MeshStandardMaterial({
//       vertexColors: true,
//       flatShading: true,
//       side: THREE.DoubleSide,
//     });

//     const mesh = new THREE.Mesh(geometry, material);
//     scene.add(mesh);

//     // Animation loop
//     const animate = () => {
//       requestAnimationFrame(animate);
//       controls.update();
//       renderer.render(scene, camera);
//     };
//     animate();

//     // Cleanup
//     return () => {
//       mountRef.current?.removeChild(renderer.domElement);
//     };
//   }, []);

//   return (
//     <div
//       ref={mountRef}
//       style={{ width: "100%", height: "500px", borderRadius: "10px" }}
//     />
//   );
// };

// export default Mine3DDEM;







// import React, { useEffect, useRef } from "react";
// import * as THREE from "three";
// import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

// const OpenPitMine: React.FC = () => {
//   const mountRef = useRef<HTMLDivElement>(null);
//   const controlsRef = useRef<OrbitControls>();

//   useEffect(() => {
//     if (!mountRef.current) return;

//     // Scene setup
//     const scene = new THREE.Scene();
//     scene.background = new THREE.Color("#0f172a");

//     const camera = new THREE.PerspectiveCamera(
//       45,
//       mountRef.current.clientWidth / mountRef.current.clientHeight,
//       0.1,
//       1000
//     );
//     camera.position.set(80, 60, 80);

//     const renderer = new THREE.WebGLRenderer({ antialias: true });
//     renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
//     mountRef.current.appendChild(renderer.domElement);

//     // Lights
//     scene.add(new THREE.AmbientLight(0xffffff, 0.6));
//     const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
//     dirLight.position.set(50, 100, 50);
//     scene.add(dirLight);

//     // Controls
//     const controls = new OrbitControls(camera, renderer.domElement);
//     controls.enableDamping = true;
//     controlsRef.current = controls;

//     // === Terraced pit ===
//     const pitGroup = new THREE.Group();
//     const pitLevels = 6; // benches
//     const pitDepth = 30;
//     const radiusStep = 8;

//     for (let i = 0; i < pitLevels; i++) {
//       const radius = 50 - i * radiusStep;
//       const y = -i * (pitDepth / pitLevels);

//       // Risk coloring by depth
//       let color = "#10b981"; // Low risk
//       if (i > pitLevels * 0.5) color = "#f59e0b"; // Medium
//       if (i > pitLevels * 0.75) color = "#ef4444"; // High

//       const geometry = new THREE.CylinderGeometry(
//         radius, radius - 3, 3, 64, 1, true
//       );
//       const material = new THREE.MeshStandardMaterial({
//         color,
//         side: THREE.DoubleSide,
//         flatShading: true,
//       });
//       const bench = new THREE.Mesh(geometry, material);
//       bench.position.y = y;
//       pitGroup.add(bench);
//     }

//     scene.add(pitGroup);

//     // Animation loop
//     const animate = () => {
//       requestAnimationFrame(animate);
//       controls.update();
//       renderer.render(scene, camera);
//     };
//     animate();

//     // Cleanup on unmount
//     return () => {
//       mountRef.current?.removeChild(renderer.domElement);
//       renderer.dispose();
//     };
//   }, []);

//   // === Button actions ===
//   const zoomIn = () => {
//     if (controlsRef.current) controlsRef.current.object.position.z -= 5;
//   };
//   const zoomOut = () => {
//     if (controlsRef.current) controlsRef.current.object.position.z += 5;
//   };
//   const rotateLeft = () => {
//     if (controlsRef.current) controlsRef.current.autoRotate = true;
//     controlsRef.current!.autoRotateSpeed = 2;
//   };
//   const rotateRight = () => {
//     if (controlsRef.current) controlsRef.current.autoRotate = true;
//     controlsRef.current!.autoRotateSpeed = -2;
//   };
//   const resetView = () => {
//     if (controlsRef.current) {
//       controlsRef.current.reset();
//       controlsRef.current.autoRotate = false;
//     }
//   };

//   return (
//     <div className="relative w-full h-[500px] bg-gray-900 rounded-lg border border-gray-700">
//       {/* 3D Container */}
//       <div ref={mountRef} className="w-full h-full rounded-lg" />

//       {/* Control Buttons */}
//       <div className="absolute top-4 right-4 flex flex-col space-y-2">
//         <button onClick={zoomIn} className="p-2 bg-blue-600 text-white rounded">+</button>
//         <button onClick={zoomOut} className="p-2 bg-blue-600 text-white rounded">-</button>
//         <button onClick={rotateLeft} className="p-2 bg-blue-600 text-white rounded">⟲</button>
//         <button onClick={rotateRight} className="p-2 bg-blue-600 text-white rounded">⟳</button>
//         <button onClick={resetView} className="p-2 bg-gray-600 text-white rounded">Reset</button>
//       </div>
//     </div>
//   );
// };

// export default OpenPitMine;








import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

const RealisticPit: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls>();

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0f172a");

    const camera = new THREE.PerspectiveCamera(
      45,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      2000
    );
    camera.position.set(100, 80, 120);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    mountRef.current.appendChild(renderer.domElement);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(100, 150, 80);
    scene.add(dirLight);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controlsRef.current = controls;

    // === Generate pit mesh (irregular benches) ===
    const size = 80;   // X-Z size
    const divisions = 64; // resolution of mesh
    const geometry = new THREE.PlaneGeometry(size, size, divisions, divisions);
    geometry.rotateX(-Math.PI / 2);

    // Create terraces (benches) with noise
    const pos = geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);

      // Base depth: circular pit shape
      const radius = Math.sqrt(x * x + z * z);
      let depth = -(30 - radius * 0.6);

      // Add terracing effect
      depth = Math.floor(depth / 3) * 3;

      // Add randomness for realism
      depth += Math.sin(x * 0.2) * 1.5 + Math.cos(z * 0.3) * 1.5;

      // Clamp outside pit
      if (radius > 40) depth = 0;

      pos.setY(i, depth);
    }
    geometry.computeVertexNormals();

    // Risk-based coloring
    const colors: number[] = [];
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      let color = new THREE.Color("#10b981"); // Low risk
      if (y < -15) color = new THREE.Color("#f59e0b"); // Medium
      if (y < -25) color = new THREE.Color("#ef4444"); // High
      colors.push(color.r, color.g, color.b);
    }
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

    const material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      flatShading: true,
      side: THREE.DoubleSide,
    });

    const pitMesh = new THREE.Mesh(geometry, material);
    scene.add(pitMesh);

    // Animation
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Cleanup
    return () => {
      mountRef.current?.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  // === Button actions ===
  const zoomIn = () => { if (controlsRef.current) controlsRef.current.object.position.z -= 5; };
  const zoomOut = () => { if (controlsRef.current) controlsRef.current.object.position.z += 5; };
  const resetView = () => { if (controlsRef.current) controlsRef.current.reset(); };

  return (
    <div className="relative w-full h-[500px] bg-gray-900 rounded-lg border border-gray-700">
      <div ref={mountRef} className="w-full h-full rounded-lg" />

      {/* Buttons */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2">
        <button onClick={zoomIn} className="p-2 bg-blue-600 text-white rounded">+</button>
        <button onClick={zoomOut} className="p-2 bg-blue-600 text-white rounded">-</button>
        <button onClick={resetView} className="p-2 bg-gray-600 text-white rounded">Reset</button>
      </div>
    </div>
  );
};

export default RealisticPit;
