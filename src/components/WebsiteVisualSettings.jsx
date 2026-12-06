import { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useSiteText } from '../context/PublicContentContext';

const applySettings = (settings) => {
  const sections = [...document.querySelectorAll('main section')];
  const hasCustomOrder = Object.values(settings || {}).some((value) => value.order != null);
  sections.forEach((element, index) => {
    const id = `section-${index}`;
    element.dataset.visualSection = id;
    const value = settings?.[id] || {};
    if (!Object.keys(value).length && !hasCustomOrder) return;
    if (value.visible != null) element.style.display = value.visible === false ? 'none' : '';
    element.style.backgroundColor = value.backgroundColor || '';
    element.style.color = value.textColor || '';
    element.style.fontFamily = value.fontFamily && value.fontFamily !== 'inherit' ? value.fontFamily : '';
    element.style.paddingTop = value.paddingTop == null ? '' : `${value.paddingTop}px`;
    element.style.paddingBottom = value.paddingBottom == null ? '' : `${value.paddingBottom}px`;
    element.style.textAlign = value.textAlign && value.textAlign !== 'inherit' ? value.textAlign : '';
    element.style.backgroundImage = value.backgroundImage ? `url("${value.backgroundImage.replaceAll('"', '')}")` : '';
    element.style.backgroundPosition = value.imagePosition || '';
    element.style.backgroundSize = value.backgroundImage ? 'cover' : '';
    element.style.order = hasCustomOrder ? String(value.order ?? index) : '';
    if (hasCustomOrder && element.parentElement) {
      element.parentElement.style.display = 'flex';
      element.parentElement.style.flexDirection = 'column';
    }
    element.querySelectorAll('h1,h2,h3,h4,p').forEach((child) => {
      child.style.fontSize = value.fontSize ? `${value.fontSize}px` : '';
    });
    if (value.animation === 'fade' || value.animation === 'rise') {
      element.style.animation = `${value.animation === 'fade' ? 'visualEditorFade' : 'visualEditorRise'} 500ms ease both`;
    } else element.style.animation = '';
  });
};

export default function WebsiteVisualSettings() {
  const location = useLocation();
  const seo = useSiteText('seo');
  const path = location.pathname;
  const saved = useMemo(() => seo.editorSettings?.pages?.[path]?.sections || {}, [seo.editorSettings, path]);
  const inPreview = window.parent !== window && new URLSearchParams(location.search).has('adminPreview');

  useEffect(() => {
    let activeId = null;
    let activeSettings = saved;
    const update = () => applySettings(activeSettings);
    const observer = new MutationObserver(update);
    observer.observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
    update();
    const onMessage = (event) => {
      if (!inPreview || event.source !== window.parent || event.origin !== window.location.origin) return;
      if (event.data?.type === 'symmetry:admin-preview') {
        activeSettings = event.data.pages?.seo?.editorSettings?.pages?.[location.pathname]?.sections || {};
        update();
      }
    };
    const onClick = (event) => {
      if (!inPreview) return;
      const section = event.target.closest('main section');
      if (!section) return;
      event.preventDefault();
      event.stopPropagation();
      activeId = section.dataset.visualSection;
      document.querySelectorAll('[data-visual-section]').forEach((node) => {
        node.style.outline = node === section ? '2px solid #b68b53' : '';
        node.style.outlineOffset = node === section ? '-2px' : '';
      });
      window.parent.postMessage({ type: 'symmetry:section-selected', section: {
        id: activeId,
        title: section.querySelector('h1,h2,h3')?.textContent?.trim() || `Section ${Number(activeId?.split('-')[1]) + 1}`,
        text: section.innerText?.trim().slice(0, 360) || '',
      } }, window.location.origin);
    };
    window.addEventListener('message', onMessage);
    document.addEventListener('click', onClick, true);
    return () => { observer.disconnect(); window.removeEventListener('message', onMessage); document.removeEventListener('click', onClick, true); };
  }, [inPreview, location.pathname, saved]);

  return <style>{`@keyframes visualEditorFade{from{opacity:0}to{opacity:1}}@keyframes visualEditorRise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>;
}
