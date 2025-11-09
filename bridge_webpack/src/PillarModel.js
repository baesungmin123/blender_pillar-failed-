import { cm1 } from './common';
import { Stuff } from './Stuff';

export class PillarModel extends Stuff {
  constructor(info) {
    super(info);

    cm1.gltfLoader.load(
      '/models/pillar4.glb', // 블렌더에서 export한 모델 경로
      glb => {
        // 🟨 그림자 설정
        glb.scene.traverse(child => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        // 🟧 모델 정보
        this.modelMesh = glb.scene;
        this.modelMesh.position.set(this.x, this.y, this.z);

        // 🟩 기둥이 붕 뜨지 않도록 살짝 내림 (기둥 높이에 맞춰 보정)
        this.modelMesh.position.y -= 5.5; // 높이 조정 (필요시 ±0.5 단위로 조절)

        // 🟦 회전 및 크기 조정
        this.modelMesh.rotation.set(
          this.rotationX,
          this.rotationY,
          this.rotationZ
        );
        this.modelMesh.scale.set(1, 1, 1); // 크기 비율 조정 (필요시 수정 가능)

        // 🟪 씬에 추가
        cm1.scene.add(this.modelMesh);

        // 🟥 Cannon 물리엔진용 바디 생성
        this.setCannonBody();
      }
    );
  }
}
