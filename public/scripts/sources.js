(() => {
    const controls = document.querySelector('.source-controls');
    if (!controls) return;
    const query = document.querySelector('#source-query');
    const category = document.querySelector('#source-category');
    const language = document.querySelector('#source-language');
    const clear = document.querySelector('#source-clear');
    const count = document.querySelector('#source-count');
    const empty = document.querySelector('.source-empty');
    const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
    const rows = [...document.querySelectorAll('.source-results .source-row')]
        .map(row => ({ row, text: normalize(row.dataset.search) }));

    function filter() {
        const terms = normalize(query.value).trim().split(/\s+/).filter(Boolean);
        const selectedCategory = category?.value || '';
        const selectedLanguage = language?.value || '';
        let visible = 0;
        for (const { row, text } of rows) {
            const matches = (!selectedCategory || row.dataset.category === selectedCategory)
                && (!selectedLanguage || row.dataset.language === selectedLanguage)
                && terms.every(term => text.includes(term));
            row.hidden = !matches;
            if (matches) visible++;
        }
        const active = terms.length > 0 || selectedCategory || selectedLanguage;
        const label = active ? `${visible} of ${rows.length} sources` : `${visible} ${visible === 1 ? 'source' : 'sources'}`;
        if (count.textContent !== label) count.textContent = label;
        empty.hidden = visible > 0;
        clear.disabled = !active;
    }

    query.addEventListener('input', filter);
    category?.addEventListener('change', filter);
    language?.addEventListener('change', filter);
    clear.addEventListener('click', () => {
        query.value = '';
        if (category) category.value = '';
        if (language) language.value = '';
        query.focus();
        filter();
    });
    filter();
    controls.hidden = false;
})();
