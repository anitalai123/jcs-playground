// The answers to "How do you want to meet them?" as soft blob tiles, each with a flat icon.
// Each answer is a <button data-value aria-pressed>, so the page handles clicks the same way as the pills.

const INK = '#0b0c0c'

// Tile colour, text colour and a flat icon (48 by 48) per way of meeting
const ways = {
  coffee: { bg: '#FFAF4A', fg: INK,
    icon: '<path d="M8 18h26v10c0 7-6 12-13 12S8 35 8 28z" fill="#FAF7F0"/><path d="M34 21h3c3 0 5 2 5 5s-2 5-5 5h-3" stroke="#FAF7F0" stroke-width="3.5" fill="none"/><rect x="6" y="40" width="30" height="3" rx="1.5" fill="#0F385C"/><path d="M15 6c-2 3 2 5 0 8M22 5c-2 3 2 5 0 9M29 6c-2 3 2 5 0 8" stroke="#6f3d1b" stroke-width="2.5" fill="none" stroke-linecap="round"/>' },
  event: { bg: '#CBB8F0', fg: INK,
    icon: '<path d="M6 14h36v7a4 4 0 0 0 0 8v7H6v-7a4 4 0 0 0 0-8z" fill="#D4351C"/><path d="M30 14v22" stroke="#FAF7F0" stroke-width="2" stroke-dasharray="3 3"/><path d="M17 20l2 4 4 .5-3 3 .8 4.5-3.8-2-3.8 2 .8-4.5-3-3 4-.5z" fill="#FFDD00"/>' },
  activity: { bg: '#11875A', fg: '#fff',
    icon: '<path d="M9 15h8a4.5 4.5 0 1 1 9 0h8v8a4.5 4.5 0 1 1 0 9v9H9z" fill="#FFDD00" transform="rotate(-8 24 26)"/><circle cx="18" cy="30" r="2.5" fill="#0F385C" opacity=".25"/>' },
  online: { bg: '#0F385C', fg: '#fff',
    icon: '<rect x="8" y="10" width="32" height="22" rx="3" fill="#D2E2F1"/><rect x="11" y="13" width="26" height="16" rx="1" fill="#1D70B8"/><path d="M4 35h40l-3 5H7z" fill="#D2E2F1"/><path d="M15 17h12a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-6l-4 3v-3a3 3 0 0 1-2-3v-2a3 3 0 0 1 3-3z" fill="#FAF7F0"/>' },
  any: { bg: '#F4B6C2', fg: INK,
    icon: '<rect x="8" y="8" width="32" height="32" rx="7" fill="#FAF7F0" transform="rotate(-10 24 24)"/><circle cx="17" cy="18" r="3" fill="#D4351C"/><circle cx="24" cy="24" r="3" fill="#D4351C"/><circle cx="31" cy="30" r="3" fill="#D4351C"/><circle cx="31" cy="17" r="3" fill="#D4351C"/><circle cx="17" cy="31" r="3" fill="#D4351C"/>' }
}

// Odd, soft shapes: each tile gets one in turn
const shapes = [
  '72px 44px 64px 36px / 56px 40px 64px 48px',
  '44px 76px 40px 68px / 48px 64px 40px 56px',
  '60px 36px 80px 44px / 64px 44px 56px 40px',
  '38px 70px 52px 80px / 44px 60px 52px 60px'
]

const check = '<span class="pt-who-check" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'

export const blobsHTML = (options, chosen) => `<div class="pt-who pt-who--blobs" role="group" aria-labelledby="q-title">
  ${options.map((o, i) => {
    const w = ways[o.value]
    return `<button type="button" class="pt-blob pt-rise" style="--i:${i};--bg:${w.bg};--fg:${w.fg};border-radius:${shapes[i % 4]}" data-value="${o.value}" aria-pressed="${chosen === o.value}">
      <span class="pt-blob__icon"><svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true" focusable="false">${w.icon}</svg></span>
      <span class="pt-blob__label">${o.label}</span>${check}
    </button>`
  }).join('')}
</div>`
