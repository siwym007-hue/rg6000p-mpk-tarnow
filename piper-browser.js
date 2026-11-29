// Piper TTS browser pipeline for the R&G 6000P Simulator.
// ONNX Runtime Web and espeak-ng phonemizer are loaded from pinned CDN versions.
// The Polish voice model itself is shipped locally in ./voice/.
const PH_CFG = { pad: "_", bos: "^", eos: "$", interspersePad: true, addBos: true, addEos: true };
const PIPER_ORT_BASE = "https://cdnjs.cloudflare.com/ajax/libs/onnxruntime-web/1.18.0/";
const PIPER_PHONEMIZER_BASE = "https://cdn.jsdelivr.net/npm/@diffusionstudio/piper-wasm@1.0.0/build/";
ort.env.wasm.wasmPaths = PIPER_ORT_BASE;
ort.env.wasm.numThreads = 1;
let phonemizerPromise;
function getPhonemizer() {
  return phonemizerPromise ??= (async () => {
    let out = [];
    const mod = await createPiperPhonemize({
      print: line => out.push(JSON.parse(line)),
      printErr: line => console.warn("[espeak]", line),
      locateFile: f => PIPER_PHONEMIZER_BASE + f,
    });
    return {
      phonemize(texts, lang) {
        out = [];
        const rc = mod.callMain(["--espeak_data", "/espeak-ng-data", "--language", lang,
          "--input", JSON.stringify(texts.map(text => ({ text })))]);
        if (rc !== 0) throw new Error("piper_phonemize exit code " + rc);
        return out;
      },
    };
  })();
}
async function createEngine(onnxUrl, cfgUrl) {
  const [buf, cfg] = await Promise.all([
    fetch(onnxUrl).then(r => { if (!r.ok) throw new Error("Nie można pobrać modelu głosu: " + r.status); return r.arrayBuffer(); }),
    fetch(cfgUrl).then(r => { if (!r.ok) throw new Error("Nie można pobrać konfiguracji głosu: " + r.status); return r.json(); })
  ]);
  const session = await ort.InferenceSession.create(buf, { executionProviders: ["wasm"] });
  const inf = cfg.inference ?? {};
  const sampleRate = cfg.audio?.sample_rate ?? 22050;
  const lang = cfg.espeak?.voice ?? "pl";
  return {
    cfg, sampleRate,
    async infer(ids, speakerId, { noiseScale = inf.noise_scale ?? 0.667, lengthScale = inf.length_scale ?? 1, noiseW = inf.noise_w ?? 0.8 } = {}) {
      const feeds = {
        input: new ort.Tensor("int64", BigInt64Array.from(ids.map(BigInt)), [1, ids.length]),
        input_lengths: new ort.Tensor("int64", BigInt64Array.from([BigInt(ids.length)]), [1]),
        scales: new ort.Tensor("float32", Float32Array.from([noiseScale, lengthScale, noiseW]), [3]),
      };
      if (speakerId != null) feeds.sid = new ort.Tensor("int64", BigInt64Array.from([BigInt(speakerId)]), [1]);
      const { output } = await session.run(feeds);
      return output.data;
    },
    async speak(text, opts = {}) {
      const ph = await getPhonemizer();
      const [{ phoneme_ids }] = ph.phonemize([text], lang);
      const eos = cfg.phoneme_id_map[PH_CFG.eos][0];
      const sentences = []; let cur = [];
      for (const id of phoneme_ids) { cur.push(id); if (id === eos) { sentences.push(cur); cur = []; } }
      if (cur.length) sentences.push(cur);
      const gap = new Float32Array(Math.round(sampleRate * (opts.sentenceSilence ?? 0.2)));
      const chunks = [];
      for (const ids of sentences) chunks.push(await this.infer(ids, opts.speakerId, opts), gap);
      const out = new Float32Array(chunks.reduce((n, c) => n + c.length, 0));
      let o = 0; for (const c of chunks) { out.set(c, o); o += c.length; }
      return out;
    },
    dispose: () => session.release(),
  };
}
window.Piper = { createEngine, getPhonemizer };
