(() => {
  'use strict';
  if (!window.THREE || !window.scene) return;
  const THREE = window.THREE;
  const scene = window.scene;

  // 1. Stadium Dome, Floodlights & Crowd Bowl
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(260, 32, 24),
    new THREE.MeshBasicMaterial({ color: '#09152b', side: THREE.BackSide })
  );
  scene.add(dome);

  const standMat = new THREE.MeshStandardMaterial({ color: '#111c33', roughness: 0.85, metalness: 0.2 });
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(118, 92, 46, 36, 1, true), standMat);
  bowl.material.side = THREE.DoubleSide;
  bowl.position.y = 18;
  scene.add(bowl);

  // Crowd sparkle ring (instanced seats)
  const seatCount = 900;
  const seats = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.9, 0.9, 0.9),
    new THREE.MeshBasicMaterial({ color: '#ffffff' }),
    seatCount
  );
  const dummy = new THREE.Object3D();
  const palette = ['#38bdf8', '#f97316', '#facc15', '#f472b6', '#e2e8f0', '#22c55e'];
  for (let i = 0; i < seatCount; i++) {
    const angle = (i / seatCount) * Math.PI * 2;
    const tier = i % 5;
    const r = 98 + tier * 3.2;
    dummy.position.set(Math.cos(angle) * r, 5 + tier * 4.5, Math.sin(angle) * r);
    dummy.lookAt(0, dummy.position.y, 0);
    dummy.updateMatrix();
    seats.setMatrixAt(i, dummy.matrix);
    seats.setColorAt(i, new THREE.Color(palette[i % palette.length]));
  }
  seats.instanceMatrix.needsUpdate = true;
  if (seats.instanceColor) seats.instanceColor.needsUpdate = true;
  scene.add(seats);

  // Overhead stadium light bars
  const barGeo = new THREE.BoxGeometry(28, 1.2, 2.2);
  const barMat = new THREE.MeshBasicMaterial({ color: '#e0f2fe' });
  [[-26, 44, -22], [26, 44, -22], [-26, 44, 22], [26, 44, 22]].forEach(([x, y, z]) => {
    const bar = new THREE.Mesh(barGeo, barMat);
    bar.position.set(x, y, z);
    bar.lookAt(0, 0, 0);
    scene.add(bar);
  });

  // 2. Upgrade existing cars with headlights, taillights, underglow & roof topper
  function enhanceCarGroup(group) {
    if (!group || group.userData.enhanced) return;
    group.userData.enhanced = true;

    const headMat = new THREE.MeshBasicMaterial({ color: '#fef9c3' });
    const tailMat = new THREE.MeshBasicMaterial({ color: '#ef4444' });
    [-0.34, 0.34].forEach(x => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.09, 0.06), headMat);
      hl.position.set(x, 0.34, 0.61);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.06), tailMat);
      tl.position.set(x, 0.36, -0.61);
      group.add(hl, tl);
    });

    const underglow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.95, 1.25),
      new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    underglow.rotation.x = -Math.PI / 2;
    underglow.position.y = 0.06;
    group.add(underglow);

    // Straw Hat / Crown topper silhouette
    const brim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.04, 18),
      new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.5 })
    );
    brim.position.set(0, 0.78, -0.05);
    const crown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.2, 0.14, 18),
      new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.4 })
    );
    crown.position.set(0, 0.85, -0.05);
    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(0.205, 0.205, 0.04, 18),
      new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.5 })
    );
    band.position.set(0, 0.81, -0.05);
    group.add(brim, crown, band);
  }

  const origTick = window.requestAnimationFrame;
  setInterval(() => {
    scene.traverse(obj => {
      if (obj.isGroup && obj.children.length >= 4 && obj.children.length <= 12) {
        enhanceCarGroup(obj);
      }
    });
  }, 600);
})();
