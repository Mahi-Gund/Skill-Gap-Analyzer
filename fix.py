import re

with open('frontend/app.js', 'r', encoding='utf-8') as f:
    content = f.read()

replacements = {
    'brain-circuit': 'fa-solid fa-brain',
    'sun': 'fa-solid fa-sun',
    'moon': 'fa-solid fa-moon',
    'loader-2': 'fa-solid fa-spinner fa-spin',
    'file-text': 'fa-solid fa-file-lines',
    'target': 'fa-solid fa-bullseye',
    'zap': 'fa-solid fa-bolt',
    'check-circle-2': 'fa-solid fa-circle-check',
    'alert-circle': 'fa-solid fa-circle-exclamation',
    'map': 'fa-solid fa-map-location-dot',
    'party-popper': 'fa-solid fa-champagne-glasses',
    'book-open': 'fa-solid fa-book-open',
    'clock': 'fa-solid fa-clock',
    'graduation-cap': 'fa-solid fa-graduation-cap',
    'arrow-right': 'fa-solid fa-arrow-right',
    'play': 'fa-solid fa-play',
    'video': 'fa-solid fa-video',
    'play-circle': 'fa-solid fa-circle-play',
    'external-link': 'fa-solid fa-arrow-up-right-from-square'
}

for lucide_name, fa_class in replacements.items():
    content = re.sub(r'<i data-lucide="' + lucide_name + r'" className="(.*?)"></i>', r'<i className="\1 ' + fa_class + r'"></i>', content)

content = content.replace('<i data-lucide={darkMode ? "sun" : "moon"} className="w-5 h-5 text-slate-600 dark:text-slate-300"></i>', '<i className={`fa-solid ${darkMode ? "fa-sun" : "fa-moon"} text-xl text-slate-600 dark:text-slate-300`}></i>')
content = content.replace('animate-spin ', '')
content = content.replace('animate-spin', '')

with open('frontend/app.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("Done")
