import { cm1 } from './common';
import { Stuff } from './Stuff';
import * as CANNON from 'cannon-es';
import { Box3, Vector3 } from 'three';

export class PillarModel extends Stuff {
  constructor(info) {
    super(info);

    cm1.gltfLoader.load(
      '/models/pillar4.glb',
      glb => {
        glb.scene.traverse(child => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        this.modelMesh = glb.scene;
        this.modelMesh.position.set(this.x, this.y, this.z);

        const modelOffset = 0.5;
        this.modelMesh.position.y += modelOffset;

        cm1.scene.add(this.modelMesh);

        const physicsOffset = modelOffset - 0.5;

        this.addPhysicsBox(physicsOffset);
      }
    );
  }

  addPhysicsBox(offsetY = 0) {
    const bbox = new Box3().setFromObject(this.modelMesh);

    const size = new Vector3();
    bbox.getSize(size);

    const center = new Vector3();
    bbox.getCenter(center);

    const shape = new CANNON.Box(
      new CANNON.Vec3(size.x / 2, size.y / 2, size.z / 2)
    );

    this.cannonBody = new CANNON.Body({
      mass: 0,
      shape,
      material: cm1.defaultMaterial,
    });

    // Cannon body 위치 조정
    this.cannonBody.position.set(center.x, center.y + offsetY, center.z);

    cm1.world.addBody(this.cannonBody);
  }
}
