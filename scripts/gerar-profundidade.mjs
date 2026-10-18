// Gera src/assets/img/hero-face-depth.png (mapa de profundidade do rosto do hero, usado no efeito 3D)
// a partir de src/assets/img/hero-face.jpg, com o modelo Depth Anything V2 rodando localmente.
//
// Só é preciso rodar de novo se a imagem do hero mudar:
//   npm i --no-save @huggingface/transformers@3 sharp
//   node scripts/gerar-profundidade.mjs
// (o modelo, ~100 MB, é baixado na primeira vez e fica em cache)
import { pipeline } from '@huggingface/transformers';
import sharp from 'sharp';

const input = 'src/assets/img/hero-face.jpg';
const output = 'src/assets/img/hero-face-depth.png';

const estimator = await pipeline('depth-estimation', 'onnx-community/depth-anything-v2-small', { dtype: 'fp32' });
const { depth } = await estimator(input); // tons de cinza, maior = mais perto

// metade do tamanho da imagem, bordas suavizadas (para a malha não rasgar) e contraste esticado
await sharp(Buffer.from(depth.data), { raw: { width: depth.width, height: depth.height, channels: 1 } })
  .resize(Math.round(depth.width / 2), Math.round(depth.height / 2), { kernel: 'lanczos3' })
  .blur(2.2)
  .normalise()
  .toColourspace('b-w')
  .png({ compressionLevel: 9 })
  .toFile(output);

console.log('salvo em', output);
