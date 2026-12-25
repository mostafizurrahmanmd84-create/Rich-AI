import { useState } from 'react';
import axios from 'axios';

export default function AdminPanel() {
  const [password, setPassword] = useState('');
  const [controls, setControls] = useState(null);
  const [knowledgeDraft, setKnowledgeDraft] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const headers = { 'X-Admin-Password': password };

  async function login(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const response = await axios.get('/api/admin/controls', { headers });
      setControls(response.data);
      setKnowledgeDraft(response.data.knowledge || '');
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to connect to the server.');
    } finally {
      setBusy(false);
    }
  }

  async function update(path, changes) {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const response = await axios.patch(path, changes, { headers });
      setControls(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not save settings.');
    } finally {
      setBusy(false);
    }
  }

  async function saveKnowledge() {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const response = await axios.patch('/api/admin/controls', { knowledge: knowledgeDraft }, { headers });
      setControls(response.data);
      setKnowledgeDraft(response.data.knowledge);
      setNotice('তথ্য সংরক্ষণ হয়েছে। AI পরের উত্তরগুলোতে এটি ব্যবহার করবে।');
    } catch (err) {
      setError(err.response?.data?.error || 'Could not save information.');
    } finally {
      setBusy(false);
    }
  }

  function toggle(label, checked, action, description) {
    return <label className="flex items-center justify-between gap-4 rounded-xl bg-slate-800 p-4">
      <span><span className="block font-medium">{label}</span>
        {description && <span className="block text-sm text-slate-400">{description}</span>}</span>
      <input type="checkbox" role="switch" checked={checked} disabled={busy}
        onChange={(event) => action(event.target.checked)}
        className="h-5 w-5 accent-blue-500" />
    </label>;
  }

  return <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100">
    <section className="mx-auto max-w-2xl space-y-5">
      <a href="/" className="text-sm text-blue-400">← Chat</a>
      <h1 className="text-3xl font-bold">AI Assistant Admin</h1>
      <p className="text-slate-400">Chatbot-এর তথ্য এবং Facebook Messenger-এর AI উত্তর ও Human Mode নিয়ন্ত্রণ করুন।</p>
      {error && <p role="alert" className="rounded-lg bg-red-950 p-3 text-red-200">{error}</p>}
      {notice && <p role="status" className="rounded-lg bg-green-950 p-3 text-green-200">{notice}</p>}
      {!controls ? <form onSubmit={login} className="space-y-3 rounded-2xl bg-slate-900 p-5">
        <label className="block">Admin password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
            required autoComplete="current-password" className="mt-2 w-full rounded-lg bg-slate-800 p-3" />
        </label>
        <button disabled={busy} className="rounded-lg bg-blue-600 px-5 py-2">Sign in</button>
      </form> : <>
        <div className="space-y-3 rounded-2xl bg-slate-900 p-5">
          <h2 className="text-xl font-semibold">AI chatbot information</h2>
          <p className="text-sm text-slate-400">Chatbot-কে যে তথ্য জানাতে চান এখানে লিখে Save করুন। এই তথ্য website chat এবং Messenger—দুটিতেই ব্যবহার হবে।</p>
          <textarea value={knowledgeDraft} maxLength={20000} rows={10} disabled={busy}
            onChange={(event) => { setKnowledgeDraft(event.target.value); setNotice(''); }}
            placeholder="যেমন: ব্যবসার সময়, ঠিকানা, পণ্য, সেবা, দাম, যোগাযোগের তথ্য..."
            className="w-full resize-y rounded-lg bg-slate-800 p-3 text-slate-100 placeholder:text-slate-500" />
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm text-slate-400">{knowledgeDraft.length}/20000</span>
            <button type="button" onClick={saveKnowledge} disabled={busy}
              className="rounded-lg bg-blue-600 px-5 py-2 disabled:opacity-50">Save information</button>
          </div>
        </div>
        <div className="space-y-3 rounded-2xl bg-slate-900 p-5">
          <h2 className="text-xl font-semibold">Global controls</h2>
          {toggle('AI Assistant', controls.aiEnabled,
            (value) => update('/api/admin/controls', { aiEnabled: value }), 'বন্ধ করলে Messenger-এ AI উত্তর দেওয়া বন্ধ হবে।')}
          {toggle('Human Mode', controls.humanMode,
            (value) => update('/api/admin/controls', { humanMode: value }), 'চালু করলে সব কথোপকথনে স্বয়ংক্রিয় উত্তর বন্ধ থাকবে।')}
          <p className="text-sm text-slate-400">Auto reply: {controls.aiEnabled && !controls.humanMode ? 'Enabled' : 'Paused'}</p>
        </div>
        <div className="space-y-3 rounded-2xl bg-slate-900 p-5">
          <h2 className="text-xl font-semibold">Conversations</h2>
          <p className="text-sm text-slate-400">নির্দিষ্ট কথোপকথনে Human Mode চালু করলে সেই ব্যক্তিকে AI উত্তর দেবে না। Facebook Inbox থেকে উত্তর দিন।</p>
          {!controls.conversations.length && <p>এখনও কোনো Messenger কথোপকথন আসেনি।</p>}
          {controls.conversations.map((item) => <div key={item.id}>
            {toggle('Sender ID: ' + item.id, item.humanMode,
              (value) => update('/api/admin/conversations/' + encodeURIComponent(item.id), { humanMode: value }),
              'Last seen: ' + new Date(item.lastSeen).toLocaleString())}
          </div>)}
        </div>
        <button onClick={() => { setControls(null); setPassword(''); setError(''); }}
          disabled={busy} className="rounded-lg bg-slate-800 px-4 py-2">Sign out</button>
      </>}
    </section>
  </main>;
}
