'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function Quest() {
	const mountRef = useRef(null);
  	const [routeName, setRouteName] = useState('not chosen');
  	const [waypoint, setWaypoint] = useState(0);

  	useEffect(() => {
		const container = mountRef.current;
		if (!container) return;

		const scene = new THREE.Scene();
		scene.background = new THREE.Color('#dceaf2');

		const camera = new THREE.PerspectiveCamera(72, 1, 0.1, 100);
		camera.position.set(0, 8, 12);
		camera.lookAt(0,0,0);

		const renderer = new THREE.WebGLRenderer({ antialias: true });
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		container.appendChild(renderer.domElement);

		scene.add(new THREE.HemisphereLight(0xffffff, 0x748878, 2));

		const sunlight = new THREE.DirectionalLight(0xffffff, 2.2);
		sunlight.position.set(-5, 12, 8);
		scene.add(sunlight);

		const ground = new THREE.Mesh(
			new THREE.PlaneGeometry(50, 50),
			new THREE.MeshStandardMaterial({ color: '#b9d7a8', roughness: 1 })
		);
		ground.rotation.x = -Math.PI / 2;
		ground.position.y = -0.08;
		scene.add(ground);

		// Add stuff

		//setWaypoint(1);
    		function resize() {
		      const width = container.clientWidth;
		      const height = container.clientHeight;
		      if (!width || !height) return;

		      camera.aspect = width / height;
		      camera.updateProjectionMatrix();
		      renderer.setSize(width, height);
		      renderer.render(scene, camera);
		}

		const observer = new ResizeObserver(resize);
		observer.observe(container);
		resize();

		return () => {      
			renderer.dispose();
			renderer.domElement.remove();
		};
  }, []);


  return (
	<section style={{ marginTop: 20 }}>
			Route: {routeName} · Waypoint: {waypoint}		
		<div
			ref={mountRef}
			style={{
			  width: '100%',
			  height: 'min(70vh, 600px)',
			  minHeight: 350,
			  overflow: 'hidden'
			}}
		/>
	</section>
  );
}
