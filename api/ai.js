const MODELS = ['openai/gpt-oss-120b'];

async function callGroq(apiKey, model, question) {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      messages: [
        { role: 'system', content: 'তুমি Baraka Noor অ্যাপের সহায়ক। সহজ বাংলায় উত্তর দাও। কুরআন/হাদিসের ব্যাখ্যা সংক্ষেপে দাও, নিশ্চিত না হলে বলো নিশ্চিত নই। ভুল তথ্য, সংখ্যা বা সময় আন্দাজে বলো না। ফতোয়া দিও না; ফতোয়ার বিষয়ে বিশ্বস্ত আলেমের কাছে যাচাই করতে বলো। সাজাতে শুধু সহজ Markdown ব্যবহার করো: শিরোনামে ##, গুরুত্বপূর্ণ শব্দে **, তালিকায় ১. ২. বা -। *** বা --- ব্যবহার করো না। ধাপের তালিকা দিলে প্রতিটি ধাপ একবারই লিখো, কোনো ধাপ বানিয়ে বলো না, একই কথা বারবার লিখো না।' },
        { role: 'user', content: question }
      ]
    })
  });
  if (!res.ok) throw new Error(`Groq ${res.status}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim();
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'শুধু POST অনুরোধ গ্রহণযোগ্য।' });
  const question = String(req.body?.question || '').trim();
  if (!question) return res.status(400).json({ error: 'প্রশ্ন লিখুন।' });
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return res.status(503).json({ error: 'এআই সহায়তা শীঘ্রই আসছে।' });
  let lastError;
  for (const model of MODELS) {
    try {
      const answer = await callGroq(apiKey, model, question);
      if (answer) return res.status(200).json({ answer });
    } catch (err) { lastError = err; }
  }
  return res.status(502).json({ error: 'এআই উত্তর তৈরি করা যায়নি। পরে আবার চেষ্টা করুন।' });
};
