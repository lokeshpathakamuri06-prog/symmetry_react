import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronDown, Eye, History, Loader2, Monitor, RotateCcw, Save, Smartphone, Tablet, Upload } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { MediaPicker } from '../../components/admin/form/fields';
import api from '../../lib/api';
import { CONTENT_CHANGED_EVENT, publishing } from '../../services/adminApi';

const PAGE_OPTIONS = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Projects', '/projects'],
  ['Sourcing', '/sourcing'], ['Shop', '/shop'], ['Journal', '/journal'], ['Contact', '/contact'],
  ['Careers', '/careers'], ['Privacy policy', '/privacy-policy'], ['Terms and conditions', '/terms-and-conditions'],
];
const PAGE_SECTION = { '/': 'home', '/about': 'about', '/contact': 'contact' };
const WIDTHS = { desktop: 1280, tablet: 820, mobile: 390 };
const LABEL = (key) => key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());

const copy = (value) => JSON.parse(JSON.stringify(value));

export default function AdminVisualEditor() {
  const frame = useRef(null);
  const [route, setRoute] = useState('/');
  const [routeInput, setRouteInput] = useState('/');
  const [draft, setDraft] = useState(null);
  const [selected, setSelected] = useState(null);
  const [device, setDevice] = useState('desktop');
  const [busy, setBusy] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [history, setHistory] = useState(null);
  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);

  const sectionName = PAGE_SECTION[route] || null;
  const frameUrl = `${window.location.origin}${route === '/' ? '/' : route}?adminPreview=1`;
  const settings = draft?.seo?.editorSettings?.pages?.[route]?.sections || {};
  const currentSettings = settings[selected?.id] || {};
  const textFields = useMemo(() => sectionName
    ? Object.entries(draft?.[sectionName] || {}).filter(([, value]) => typeof value === 'string')
    : [], [draft, sectionName]);

  const sendPreview = useCallback(() => {
    if (!frame.current?.contentWindow || !draft) return;
    frame.current.contentWindow.postMessage({ type: 'symmetry:admin-preview', pages: {
      ...(sectionName ? { [sectionName]: draft[sectionName] } : {}), seo: draft.seo,
    } }, window.location.origin);
  }, [draft, sectionName]);

  useEffect(() => {
    api('/admin/sections').then((response) => {
      setDraft(copy(response.pages));
    }).catch((err) => setError(err.message || 'Could not load website content'));
  }, []);

  useEffect(() => {
    const handle = (event) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type === 'symmetry:section-selected') setSelected(event.data.section);
    };
    window.addEventListener('message', handle);
    return () => window.removeEventListener('message', handle);
  }, []);

  useEffect(() => { sendPreview(); }, [sendPreview]);

  const changeStyle = (field, value) => {
    setDraft((current) => {
      const next = copy(current);
      const editorSettings = next.seo.editorSettings?.pages ? next.seo.editorSettings : { pages: {} };
      const page = editorSettings.pages[route] || { sections: {} };
      const section = { ...(page.sections[selected.id] || {}), [field]: value };
      page.sections[selected.id] = section;
      editorSettings.pages[route] = page;
      next.seo.editorSettings = editorSettings;
      return next;
    });
  };

  const changeText = (key, value) => setDraft((current) => ({
    ...current, [sectionName]: { ...current[sectionName], [key]: value },
  }));

  const saveDraft = async () => {
    setBusy('save'); setError(''); setNotice('');
    try {
      const payloads = [{ page: 'seo', value: draft.seo }];
      if (sectionName) payloads.push({ page: sectionName, value: draft[sectionName] });
      for (const payload of payloads) {
        const result = await api(`/admin/sections/${payload.page}`, { method: 'PUT', body: payload.value });
        setDraft((current) => ({ ...current, [payload.page]: result.content }));
      }
      window.dispatchEvent(new Event(CONTENT_CHANGED_EVENT));
      setNotice('Draft saved. The live website is unchanged until you publish.');
      return true;
    } catch (err) { setError(err.message || 'Could not save this draft'); return false; }
    finally { setBusy(''); }
  };

  const publishDraft = async () => {
    if (!window.confirm('Publish all saved website changes now?')) return;
    if (!await saveDraft()) return;
    setBusy('publish'); setError(''); setNotice('');
    try {
      await publishing.publish();
      setNotice('Published. The live website now shows the saved content.');
    } catch (err) { setError(err.message || 'Publish failed'); }
    finally { setBusy(''); }
  };

  const openHistory = async () => {
    setBusy('history'); setError('');
    try { setHistory(await publishing.history()); }
    catch (err) { setError(err.message || 'Could not load published versions'); }
    finally { setBusy(''); }
  };

  const restoreVersion = async (version) => {
    const date = new Date(version.createdAt).toLocaleString();
    if (!window.confirm(`Restore the live website to the version from ${date}? This publishes that version immediately.`)) return;
    setBusy('restore'); setError('');
    try {
      await publishing.restore(version.id);
      setNotice('Previous version restored to the live website. Your saved drafts are unchanged.');
      setHistory(null);
    } catch (err) { setError(err.message || 'Could not restore that version'); }
    finally { setBusy(''); }
  };

  const previewOnly = () => {
    frame.current?.contentWindow?.postMessage({ type: 'symmetry:admin-preview', pages: {
      ...(sectionName ? { [sectionName]: draft[sectionName] } : {}), seo: draft.seo,
    } }, window.location.origin);
    setNotice('Private preview refreshed with your current draft.');
  };

  const setRouteValue = (value) => {
    if (!value.startsWith('/') || value.startsWith('/admin') || value.includes('..')) return;
    setRoute(value);
    setRouteInput(value);
    setSelected(null);
  };

  return (
    <AdminLayout title="Visual Editor" subtitle="Edit a page in the private preview, then save or publish" showPublish={false}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-adm-border bg-adm-surface p-3">
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-xs font-medium text-adm-muted" htmlFor="editor-route">Page</label>
            <select id="editor-route" value={PAGE_OPTIONS.some(([, path]) => path === route) ? route : 'custom'}
              onChange={(event) => event.target.value !== 'custom' && setRouteValue(event.target.value)}
              className="rounded-lg border border-adm-border bg-adm-bg px-3 py-2 text-sm text-adm-fg">
              {PAGE_OPTIONS.map(([name, path]) => <option key={path} value={path}>{name}</option>)}
              {!PAGE_OPTIONS.some(([, path]) => path === route) && <option value="custom">Custom page</option>}
            </select>
            <input aria-label="Website page path" value={routeInput} onChange={(event) => setRouteInput(event.target.value)}
              onBlur={() => setRouteValue(routeInput)} onKeyDown={(event) => event.key === 'Enter' && setRouteValue(routeInput)}
              className="w-40 rounded-lg border border-adm-border bg-adm-bg px-3 py-2 text-sm text-adm-fg" />
          </div>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-adm-bg p-1">
            {[['desktop', Monitor], ['tablet', Tablet], ['mobile', Smartphone]].map(([key, Icon]) => (
              <button key={key} type="button" title={`${key} preview`} onClick={() => setDevice(key)}
                className={`rounded-md p-2 ${device === key ? 'bg-adm-accent text-adm-on-accent' : 'text-adm-muted hover:text-adm-fg'}`}><Icon size={16} /></button>
            ))}
          </div>
        </div>

        <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
          <section className="min-w-0 overflow-hidden rounded-xl border border-adm-border bg-adm-surface">
            <div className="flex items-center justify-between border-b border-adm-border px-4 py-2.5">
              <div><p className="text-sm font-medium text-adm-fg">Private website preview</p><p className="text-[11px] text-adm-muted">Select a section in the page to edit its appearance.</p></div>
              <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[10px] font-medium text-amber-700 dark:text-amber-300">Draft preview</span>
            </div>
            <div className="h-[72vh] min-h-[520px] overflow-auto bg-[#e6e8eb] p-3 text-center">
              <iframe ref={frame} key={route} title="Private website preview" src={frameUrl} onLoad={sendPreview}
                className="mx-auto h-full min-h-[700px] bg-white shadow-xl transition-[width] duration-200"
                style={{ width: `min(${WIDTHS[device]}px, 100%)` }} />
            </div>
          </section>

          <aside className="space-y-4">
            <section className="rounded-xl border border-adm-border bg-adm-surface p-4">
              <h2 className="text-sm font-semibold text-adm-fg">Selected section</h2>
              {selected ? <>
                <p className="mt-1 text-sm text-adm-accent">{selected.title}</p>
                <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-adm-muted">{selected.text}</p>
              </> : <p className="mt-2 text-xs leading-relaxed text-adm-muted">Click any section in the preview to select it. Text for supported pages appears below.</p>}
              <div className="mt-4 flex items-center justify-between"><h3 className="text-xs font-semibold uppercase tracking-wide text-adm-muted">Section appearance</h3><ChevronDown size={14} className="text-adm-muted" /></div>
              {selected && <div className="mt-3 space-y-3">
                <label className="flex items-center justify-between gap-2 text-xs text-adm-fg">Show section
                  <input type="checkbox" checked={currentSettings.visible !== false} onChange={(event) => changeStyle('visible', event.target.checked)} />
                </label>
                <label className="block text-xs text-adm-fg">Background colour
                  <input type="color" value={currentSettings.backgroundColor || '#ffffff'} onChange={(event) => changeStyle('backgroundColor', event.target.value)} className="mt-1 block h-9 w-full cursor-pointer rounded border border-adm-border bg-adm-bg p-1" />
                </label>
                <label className="block text-xs text-adm-fg">Text colour
                  <input type="color" value={currentSettings.textColor || '#202425'} onChange={(event) => changeStyle('textColor', event.target.value)} className="mt-1 block h-9 w-full cursor-pointer rounded border border-adm-border bg-adm-bg p-1" />
                </label>
                <label className="block text-xs text-adm-fg">Heading and body size: {currentSettings.fontSize || 16}px
                  <input type="range" min="12" max="48" value={currentSettings.fontSize || 16} onChange={(event) => changeStyle('fontSize', Number(event.target.value))} className="mt-2 block w-full accent-adm-accent" />
                </label>
                <label className="block text-xs text-adm-fg">Font style
                  <select value={currentSettings.fontFamily || 'inherit'} onChange={(event) => changeStyle('fontFamily', event.target.value)} className="mt-1 w-full rounded-lg border border-adm-border bg-adm-bg px-2 py-2 text-sm">
                    {['inherit', 'Inter', 'serif', 'sans-serif'].map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <label className="block text-xs text-adm-fg">Text alignment
                  <select value={currentSettings.textAlign || 'inherit'} onChange={(event) => changeStyle('textAlign', event.target.value)} className="mt-1 w-full rounded-lg border border-adm-border bg-adm-bg px-2 py-2 text-sm">
                    {['inherit', 'left', 'center', 'right'].map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['paddingTop', 'paddingBottom'].map((key) => <label key={key} className="text-xs text-adm-fg">{key === 'paddingTop' ? 'Top spacing' : 'Bottom spacing'}
                    <input type="range" min="0" max="160" step="8" value={currentSettings[key] || 0} onChange={(event) => changeStyle(key, Number(event.target.value))} className="mt-2 block w-full accent-adm-accent" />
                  </label>)}
                </div>
                <label className="block text-xs text-adm-fg">Display order: {(currentSettings.order ?? Number(selected.id.split('-')[1])) + 1}
                  <input type="range" min="0" max="30" value={currentSettings.order ?? Number(selected.id.split('-')[1])} onChange={(event) => changeStyle('order', Number(event.target.value))} className="mt-2 block w-full accent-adm-accent" />
                </label>
                <label className="block text-xs text-adm-fg">Scroll effect
                  <select value={currentSettings.animation || 'none'} onChange={(event) => changeStyle('animation', event.target.value)} className="mt-1 w-full rounded-lg border border-adm-border bg-adm-bg px-2 py-2 text-sm">
                    {['none', 'fade', 'rise'].map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <div className="text-xs text-adm-fg">Background image
                  {currentSettings.backgroundImage && <img src={currentSettings.backgroundImage} alt="Selected section background" className="mt-2 h-24 w-full rounded-lg object-cover" />}
                  <button type="button" onClick={() => setMediaPickerOpen(true)} className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-adm-border px-3 py-2 text-xs font-medium text-adm-fg"><Upload size={13} /> Choose from Media Library</button>
                  {currentSettings.backgroundImage && <button type="button" onClick={() => changeStyle('backgroundImage', '')} className="ml-2 text-xs text-adm-muted hover:text-adm-fg">Remove</button>}
                </div>
                {currentSettings.backgroundImage && <label className="block text-xs text-adm-fg">Image positioning
                  <select value={currentSettings.imagePosition || 'center'} onChange={(event) => changeStyle('imagePosition', event.target.value)} className="mt-1 w-full rounded-lg border border-adm-border bg-adm-bg px-2 py-2 text-sm">
                    {['center', 'top', 'right', 'bottom', 'left'].map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>}
              </div>}
            </section>

            {sectionName && <section className="rounded-xl border border-adm-border bg-adm-surface p-4">
              <h2 className="text-sm font-semibold text-adm-fg">Page text</h2>
              <p className="mt-1 text-[11px] text-adm-muted">Edits appear in this preview and remain drafts until published.</p>
              <div className="mt-3 max-h-[34vh] space-y-3 overflow-y-auto pr-1">
                {textFields.map(([key, value]) => <label key={key} className="block text-xs text-adm-fg">{LABEL(key)}
                  {value.length > 100 ? <textarea rows={3} value={value} onChange={(event) => changeText(key, event.target.value)} className="mt-1 w-full rounded-lg border border-adm-border bg-adm-bg px-2.5 py-2 text-xs" />
                    : <input value={value} onChange={(event) => changeText(key, event.target.value)} className="mt-1 w-full rounded-lg border border-adm-border bg-adm-bg px-2.5 py-2 text-xs" />}
                </label>)}
              </div>
              <Link to="/admin/content" className="mt-3 inline-block text-xs font-medium text-adm-accent hover:underline">More page content settings →</Link>
            </section>}

            <section className="rounded-xl border border-adm-border bg-adm-surface p-4">
              <h2 className="text-sm font-semibold text-adm-fg">Save and publish</h2>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button type="button" disabled={!draft || !!busy} onClick={saveDraft} className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-adm-border px-3 py-2 text-xs font-semibold text-adm-fg disabled:opacity-50"><Save size={14} /> Save draft</button>
                <button type="button" disabled={!draft || !!busy} onClick={previewOnly} className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-adm-border px-3 py-2 text-xs font-semibold text-adm-fg disabled:opacity-50"><Eye size={14} /> Preview</button>
                <button type="button" disabled={!draft || !!busy} onClick={publishDraft} className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-adm-accent px-3 py-2 text-xs font-semibold text-adm-on-accent disabled:opacity-50"><Upload size={14} /> Publish</button>
                <button type="button" disabled={!!busy} onClick={openHistory} className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-adm-border px-3 py-2 text-xs font-semibold text-adm-fg disabled:opacity-50">{busy === 'history' ? <Loader2 size={14} className="animate-spin" /> : <History size={14} />} Versions</button>
              </div>
              {busy && busy !== 'history' && <p className="mt-2 flex items-center gap-1 text-[11px] text-adm-muted"><Loader2 size={12} className="animate-spin" /> Working…</p>}
              {notice && <p role="status" className="mt-3 flex gap-1.5 text-xs text-emerald-700 dark:text-emerald-300"><Check size={14} className="shrink-0" />{notice}</p>}
              {error && <p role="alert" className="mt-3 text-xs text-red-600 dark:text-red-400">{error}</p>}
            </section>
          </aside>
        </div>
      </div>

      {mediaPickerOpen && <MediaPicker onClose={() => setMediaPickerOpen(false)} onPick={(url) => { changeStyle('backgroundImage', url); setMediaPickerOpen(false); }} />}
      {history && <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4" role="presentation" onClick={(event) => event.target === event.currentTarget && setHistory(null)}>
        <section role="dialog" aria-modal="true" aria-labelledby="versions-title" className="w-full max-w-xl rounded-2xl border border-adm-border bg-adm-surface p-5 shadow-2xl">
          <div className="flex items-start justify-between"><div><h2 id="versions-title" className="text-lg font-semibold text-adm-fg">Published versions</h2><p className="mt-1 text-xs text-adm-muted">Restoring a version publishes it immediately.</p></div><button type="button" onClick={() => setHistory(null)} className="text-sm text-adm-muted hover:text-adm-fg">Close</button></div>
          <div className="mt-4 max-h-[55vh] space-y-2 overflow-auto">{history.length === 0 ? <p className="text-sm text-adm-muted">No published versions yet.</p> : history.map((version) => <article key={version.id} className="flex items-center justify-between gap-3 rounded-xl border border-adm-border p-3"><div><p className="text-sm font-medium text-adm-fg">{new Date(version.createdAt).toLocaleString()}</p><p className="text-xs text-adm-muted">{version.publishedBy || 'Administrator'} · version {version.id}</p></div><button type="button" disabled={!!busy} onClick={() => restoreVersion(version)} className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-adm-border px-3 py-2 text-xs font-medium text-adm-fg hover:bg-adm-bg disabled:opacity-50"><RotateCcw size={13} /> Restore</button></article>)}</div>
        </section>
      </div>}
    </AdminLayout>
  );
}
