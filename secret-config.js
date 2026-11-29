// secret-config.js — 送るページ（secret.html）に出してよい欄（説明の正本は game-relay の client/secret/secret-config.js）
window.SECRET_APP = {
  app: 'honkowa-soup',
  name: 'ほんこわスープ',
  fields: [
    { k: 'gemini-api-key', label: 'Gemini の API キー', kind: 'secret', ls: 'honkowa-soup-gemini-api-key', json: true, optional: true, placeholder: 'AIza…', keyUrl: 'https://aistudio.google.com/apikey' },
    { k: 'groq-api-key', label: 'Groq の API キー', kind: 'secret', ls: 'honkowa-soup-groq-api-key', json: true, optional: true, placeholder: 'gsk_…', keyUrl: 'https://console.groq.com/keys' },
    { k: 'github-pat', label: 'データリポジトリのトークン', kind: 'secret', ls: 'honkowa-soup-github-pat', json: true, placeholder: 'github_pat_…', keyUrl: 'https://github.com/settings/personal-access-tokens/new?name=honkowa-soup' },
    { k: 'data-repo', label: 'データリポジトリ', kind: 'repo', ls: 'honkowa-soup-data-repo', json: true, optional: true, placeholder: '例: yourname/honkowa-soup-data' },
  ],
};
