const CATEGORY_COLORS = {
    'Gıda': '#e67e22',
    'Fatura': '#3498db',
    'Ulaşım': '#9b59b6',
    'Eğlence': '#e74c3c',
    'Maaş': '#2ecc71',
    'Diğer': '#95a5a6'
};
const DEFAULT_CATEGORY = 'Diğer';
const MONTHLY_LIMIT_KEY = 'monthlyLimit';
const RECURRING_KEY = 'recurringTemplates';

const transactionForm = document.getElementById('transaction-form');
const formTitleEl = document.getElementById('form-title');
const typeInput = document.getElementById('type');
const categoryInput = document.getElementById('category');
const amountInput = document.getElementById('amount');
const descriptionInput = document.getElementById('description');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-edit');
const transactionList = document.getElementById('transaction-list');
const balanceEl = document.getElementById('balance');
const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');
const emptyState = document.getElementById('empty-state');
const resultCountEl = document.getElementById('result-count');
const filterSearchInput = document.getElementById('filter-search');
const filterTypeSelect = document.getElementById('filter-type');
const filterPeriodSelect = document.getElementById('filter-period');
const clearFiltersBtn = document.getElementById('clear-filters');
const chartCanvas = document.getElementById('budget-chart');
const chartCtx = chartCanvas.getContext('2d');
const chartLegendEl = document.getElementById('chart-legend');

const limitInput = document.getElementById('limit-input');
const saveLimitBtn = document.getElementById('save-limit');
const budgetSpentEl = document.getElementById('budget-spent');
const budgetPercentEl = document.getElementById('budget-percent');
const budgetProgressBar = document.getElementById('budget-progressbar');
const budgetProgressFill = document.getElementById('budget-progress-fill');
const budgetStatusEl = document.getElementById('budget-status');

const recurringForm = document.getElementById('recurring-form');
const recurringTypeInput = document.getElementById('recurring-type');
const recurringCategoryInput = document.getElementById('recurring-category');
const recurringAmountInput = document.getElementById('recurring-amount');
const recurringDayInput = document.getElementById('recurring-day');
const recurringDescriptionInput = document.getElementById('recurring-description');
const recurringAutoInput = document.getElementById('recurring-auto');
const recurringListEl = document.getElementById('recurring-list');

let transactions = loadTransactions();
let monthlyLimit = loadMonthlyLimit();
let recurringTemplates = loadRecurringTemplates();
let editingId = null;

function loadTransactions() {
    try {
        const stored = JSON.parse(localStorage.getItem('transactions'));
        if (!Array.isArray(stored)) {
            return [];
        }

        return stored.map(transaction => ({
            ...transaction,
            category: CATEGORY_COLORS[transaction.category] ? transaction.category : DEFAULT_CATEGORY
        }));
    } catch (error) {
        return [];
    }
}

function loadMonthlyLimit() {
    const stored = parseFloat(localStorage.getItem(MONTHLY_LIMIT_KEY));
    return Number.isFinite(stored) && stored > 0 ? stored : null;
}

function loadRecurringTemplates() {
    try {
        const stored = JSON.parse(localStorage.getItem(RECURRING_KEY));
        if (!Array.isArray(stored)) {
            return [];
        }

        return stored
            .map(template => ({
                id: template.id,
                type: template.type === 'income' ? 'income' : 'expense',
                category: CATEGORY_COLORS[template.category] ? template.category : DEFAULT_CATEGORY,
                amount: Number(template.amount) || 0,
                description: String(template.description || ''),
                day: Math.min(31, Math.max(1, parseInt(template.day, 10) || 1)),
                auto: Boolean(template.auto),
                lastApplied: typeof template.lastApplied === 'string' ? template.lastApplied : null
            }))
            .filter(template => template.description && template.amount > 0);
    } catch (error) {
        return [];
    }
}

function saveTransactions() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function saveRecurringTemplates() {
    localStorage.setItem(RECURRING_KEY, JSON.stringify(recurringTemplates));
}

function createId() {
    return Date.now() * 1000 + Math.floor(Math.random() * 1000);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'TRY'
    }).format(amount);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR');
}

function monthKey(date = new Date()) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function getPeriodRange(period) {
    const now = new Date();

    if (period === 'this-month') {
        return {
            start: new Date(now.getFullYear(), now.getMonth(), 1),
            end: new Date(now.getFullYear(), now.getMonth() + 1, 1)
        };
    }

    if (period === 'last-month') {
        return {
            start: new Date(now.getFullYear(), now.getMonth() - 1, 1),
            end: new Date(now.getFullYear(), now.getMonth(), 1)
        };
    }

    return null;
}

function filtersAreActive() {
    return filterSearchInput.value.trim() !== '' ||
        filterTypeSelect.value !== 'all' ||
        filterPeriodSelect.value !== 'all';
}

function getFilteredTransactions() {
    const searchTerm = filterSearchInput.value.trim().toLocaleLowerCase('tr-TR');
    const type = filterTypeSelect.value;
    const range = getPeriodRange(filterPeriodSelect.value);

    return transactions.filter(transaction => {
        if (type !== 'all' && transaction.type !== type) {
            return false;
        }

        if (searchTerm &&
            !(transaction.description || '').toLocaleLowerCase('tr-TR').includes(searchTerm)) {
            return false;
        }

        if (range) {
            const date = new Date(transaction.date);
            if (Number.isNaN(date.getTime()) || date < range.start || date >= range.end) {
                return false;
            }
        }

        return true;
    });
}

function updateBalance() {
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === 'income') {
            totalIncome += transaction.amount;
        } else if (transaction.type === 'expense') {
            totalExpense += transaction.amount;
        }
    });

    balanceEl.textContent = formatCurrency(totalIncome - totalExpense);
    totalIncomeEl.textContent = formatCurrency(totalIncome);
    totalExpenseEl.textContent = formatCurrency(totalExpense);
}

function getCurrentMonthExpense() {
    const range = getPeriodRange('this-month');

    return transactions.reduce((sum, transaction) => {
        if (transaction.type !== 'expense') {
            return sum;
        }

        const date = new Date(transaction.date);
        if (Number.isNaN(date.getTime()) || date < range.start || date >= range.end) {
            return sum;
        }

        return sum + transaction.amount;
    }, 0);
}

function updateBudget() {
    const spent = getCurrentMonthExpense();
    const hasLimit = monthlyLimit !== null;
    const percent = hasLimit ? (spent / monthlyLimit) * 100 : 0;
    const displayPercent = Math.round(percent);

    budgetSpentEl.textContent = formatCurrency(spent);
    budgetPercentEl.textContent = hasLimit ? `%${displayPercent}` : '%0';

    const barPercent = Math.min(100, Math.max(0, percent));
    budgetProgressFill.style.width = hasLimit ? `${barPercent}%` : '0%';
    budgetProgressBar.setAttribute('aria-valuenow', String(Math.round(barPercent)));

    budgetProgressBar.classList.remove('safe', 'warning', 'danger');
    budgetProgressFill.classList.remove('safe', 'warning', 'danger');
    budgetPercentEl.classList.remove('safe', 'warning', 'danger');

    if (!hasLimit) {
        budgetStatusEl.textContent = 'Henüz limit belirlenmedi. Bu ay için bir harcama limiti girin.';
        return;
    }

    let state = 'safe';
    if (percent >= 100) {
        state = 'danger';
    } else if (percent >= 80) {
        state = 'warning';
    }

    budgetProgressBar.classList.add(state);
    budgetProgressFill.classList.add(state);
    budgetPercentEl.classList.add(state);

    if (percent >= 100) {
        budgetStatusEl.textContent =
            `Limit aşıldı! ${formatCurrency(spent - monthlyLimit)} fazla harcandı.`;
    } else if (percent >= 80) {
        budgetStatusEl.textContent =
            `Dikkat: Limitin %${displayPercent}'ine ulaştınız. Kalan: ${formatCurrency(monthlyLimit - spent)}`;
    } else {
        budgetStatusEl.textContent =
            `Limitin %${displayPercent}'i kullanıldı. Kalan: ${formatCurrency(monthlyLimit - spent)}`;
    }
}

function getCategoryColor(category) {
    return CATEGORY_COLORS[category] || CATEGORY_COLORS[DEFAULT_CATEGORY];
}

function updateChart() {
    const totals = new Map();

    transactions.forEach(transaction => {
        if (transaction.type !== 'expense') {
            return;
        }

        totals.set(transaction.category, (totals.get(transaction.category) || 0) + transaction.amount);
    });

    const entries = [...totals.entries()].sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((sum, [, value]) => sum + value, 0);

    drawCategoryChart(entries, total);
    renderChartLegend(entries, total);
}

function drawCategoryChart(entries, total) {
    const size = 220;
    const dpr = window.devicePixelRatio || 1;

    chartCanvas.width = size * dpr;
    chartCanvas.height = size * dpr;
    chartCanvas.style.width = `${size}px`;
    chartCanvas.style.height = `${size}px`;

    chartCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    chartCtx.clearRect(0, 0, size, size);

    const center = size / 2;
    const barRadius = center - 23;

    chartCtx.lineWidth = 26;

    if (total <= 0) {
        chartCanvas.setAttribute('aria-label', 'Henüz gider kaydı yok');
        chartCtx.beginPath();
        chartCtx.strokeStyle = '#eceff3';
        chartCtx.arc(center, center, barRadius, 0, Math.PI * 2);
        chartCtx.stroke();
        drawChartCenter(center, 'Gider yok', '');
        return;
    }

    let startAngle = -Math.PI / 2;

    entries.forEach(([category, value]) => {
        const angle = (value / total) * Math.PI * 2;

        chartCtx.beginPath();
        chartCtx.strokeStyle = getCategoryColor(category);
        chartCtx.arc(center, center, barRadius, startAngle, startAngle + angle);
        chartCtx.stroke();

        startAngle += angle;
    });

    const summary = entries
        .map(([category, value]) => `${category} ${formatCurrency(value)}`)
        .join(', ');
    chartCanvas.setAttribute('aria-label', `Gider dağılımı: ${summary}`);

    drawChartCenter(center, formatCurrency(total), 'Toplam gider');
}

function drawChartCenter(center, mainText, subText) {
    chartCtx.textAlign = 'center';
    chartCtx.textBaseline = 'middle';

    if (subText) {
        chartCtx.fillStyle = '#888';
        chartCtx.font = '500 12px sans-serif';
        chartCtx.fillText(subText, center, center - 14);

        chartCtx.fillStyle = '#333';
        chartCtx.font = `600 ${mainText.length > 12 ? 12 : 15}px sans-serif`;
        chartCtx.fillText(mainText, center, center + 7);
    } else {
        chartCtx.fillStyle = '#999';
        chartCtx.font = '500 13px sans-serif';
        chartCtx.fillText(mainText, center, center);
    }
}

function renderChartLegend(entries, total) {
    chartLegendEl.innerHTML = '';

    if (entries.length === 0) {
        const message = document.createElement('p');
        message.className = 'legend-empty';
        message.textContent = 'Henüz gider kaydı yok. Gider ekledikçe dağılım burada görünecek.';
        chartLegendEl.appendChild(message);
        return;
    }

    entries.forEach(([category, value]) => {
        const item = document.createElement('div');
        item.className = 'legend-item';

        const dot = document.createElement('span');
        dot.className = 'legend-dot';
        dot.style.backgroundColor = getCategoryColor(category);

        const label = document.createElement('span');
        label.className = 'legend-label';
        label.textContent = category;

        const amount = document.createElement('strong');
        amount.className = 'legend-value';
        amount.textContent = `${formatCurrency(value)} · %${Math.round((value / total) * 100)}`;

        item.appendChild(dot);
        item.appendChild(label);
        item.appendChild(amount);
        chartLegendEl.appendChild(item);
    });
}

function createBadge(text, className) {
    const badge = document.createElement('span');
    badge.className = `type-badge ${className}`;
    badge.textContent = text;
    return badge;
}

function createCategoryBadge(category) {
    const color = getCategoryColor(category);
    const badge = createBadge(category, 'category-badge');
    badge.style.color = color;
    badge.style.backgroundColor = `${color}22`;
    return badge;
}

function renderTransactions() {
    const filtered = getFilteredTransactions();
    const filtersActive = filtersAreActive();

    transactionList.innerHTML = '';

    if (filtered.length === 0) {
        emptyState.textContent = filtersActive
            ? 'Filtrelere uygun kayıt bulunamadı.'
            : 'Henüz kayıt bulunmuyor. Yukarıdaki formdan ekleme yapabilirsiniz.';
        emptyState.classList.add('show');
    } else {
        emptyState.classList.remove('show');

        filtered.slice().reverse().forEach(transaction => {
            const tr = document.createElement('tr');

            const descTd = document.createElement('td');
            descTd.textContent = transaction.description;

            const categoryTd = document.createElement('td');
            categoryTd.appendChild(createCategoryBadge(transaction.category));

            const typeTd = document.createElement('td');
            typeTd.appendChild(createBadge(
                transaction.type === 'income' ? 'Gelir' : 'Gider',
                transaction.type === 'income' ? 'type-income' : 'type-expense'
            ));

            const amountTd = document.createElement('td');
            amountTd.className = transaction.type === 'income' ? 'amount-income' : 'amount-expense';
            amountTd.textContent = (transaction.type === 'income' ? '+ ' : '- ') + formatCurrency(transaction.amount);

            const dateTd = document.createElement('td');
            dateTd.textContent = formatDate(transaction.date);

            const actionTd = document.createElement('td');
            const actions = document.createElement('div');
            actions.className = 'row-actions';

            const editBtn = document.createElement('button');
            editBtn.className = 'btn-edit';
            editBtn.textContent = 'Düzenle';
            editBtn.onclick = () => startEdit(transaction.id);

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn-delete';
            deleteBtn.textContent = 'Sil';
            deleteBtn.onclick = () => deleteTransaction(transaction.id);

            actions.appendChild(editBtn);
            actions.appendChild(deleteBtn);
            actionTd.appendChild(actions);

            tr.appendChild(descTd);
            tr.appendChild(categoryTd);
            tr.appendChild(typeTd);
            tr.appendChild(amountTd);
            tr.appendChild(dateTd);
            tr.appendChild(actionTd);

            transactionList.appendChild(tr);
        });
    }

    resultCountEl.textContent = filtersActive
        ? `${filtered.length} / ${transactions.length} kayıt gösteriliyor`
        : (transactions.length > 0 ? `${transactions.length} kayıt` : '');

    updateBalance();
    updateBudget();
    updateChart();
}

function startEdit(id) {
    const transaction = transactions.find(t => t.id === id);
    if (!transaction) {
        return;
    }

    editingId = id;
    typeInput.value = transaction.type;
    categoryInput.value = transaction.category;
    amountInput.value = transaction.amount;
    descriptionInput.value = transaction.description;

    formTitleEl.textContent = 'Kaydı Düzenle';
    submitBtn.textContent = 'Güncelle';
    cancelBtn.hidden = false;

    transactionForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    amountInput.focus();
}

function resetForm() {
    editingId = null;
    transactionForm.reset();
    formTitleEl.textContent = 'Yeni Kayıt Ekle';
    submitBtn.textContent = 'Ekle';
    cancelBtn.hidden = true;
}

function deleteTransaction(id) {
    if (!confirm('Bu kaydı silmek istediğinize emin misiniz?')) {
        return;
    }

    transactions = transactions.filter(t => t.id !== id);

    if (editingId === id) {
        resetForm();
    }

    saveTransactions();
    renderTransactions();
}

function daysInMonth(date) {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}

function addRecurringTransaction(template, date) {
    transactions.push({
        id: createId(),
        type: template.type,
        category: template.category,
        amount: template.amount,
        description: template.description,
        date: date.toISOString(),
        recurringId: template.id
    });
    saveTransactions();
}

function applyRecurringTransactions() {
    const currentKey = monthKey();
    const now = new Date();
    let changed = false;

    recurringTemplates.forEach(template => {
        if (!template.auto || template.lastApplied === currentKey) {
            return;
        }

        const day = Math.min(template.day, daysInMonth(now));
        addRecurringTransaction(template, new Date(now.getFullYear(), now.getMonth(), day));
        template.lastApplied = currentKey;
        changed = true;
    });

    if (changed) {
        saveRecurringTemplates();
    }
}

function addRecurringNow(id) {
    const template = recurringTemplates.find(t => t.id === id);
    if (!template) {
        return;
    }

    if (template.lastApplied === monthKey()) {
        alert('Bu şablon bu ay için zaten eklendi.');
        return;
    }

    addRecurringTransaction(template, new Date());
    template.lastApplied = monthKey();
    saveRecurringTemplates();
    renderTransactions();
    renderRecurringTemplates();
}

function deleteRecurringTemplate(id) {
    if (!confirm('Bu tekrarlayan işlem şablonu silinsin mi? Oluşturulmuş kayıtlar silinmez.')) {
        return;
    }

    recurringTemplates = recurringTemplates.filter(t => t.id !== id);
    saveRecurringTemplates();
    renderRecurringTemplates();
}

function renderRecurringTemplates() {
    recurringListEl.innerHTML = '';

    if (recurringTemplates.length === 0) {
        const message = document.createElement('p');
        message.className = 'recurring-empty';
        message.textContent = 'Henüz tekrarlayan işlem yok. Kira, abonelik veya maaş gibi düzenli kalemleri yukarıdan ekleyin.';
        recurringListEl.appendChild(message);
        return;
    }

    const currentKey = monthKey();

    recurringTemplates.forEach(template => {
        const item = document.createElement('div');
        item.className = 'recurring-item';

        const info = document.createElement('div');
        info.className = 'recurring-info';

        const title = document.createElement('div');
        title.className = 'recurring-title';
        title.textContent = template.description;

        if (template.auto) {
            const autoBadge = document.createElement('span');
            autoBadge.className = 'auto-badge';
            autoBadge.textContent = 'Otomatik';
            title.appendChild(autoBadge);
        }

        const meta = document.createElement('div');
        meta.className = 'recurring-meta';
        meta.appendChild(createBadge(
            template.type === 'income' ? 'Gelir' : 'Gider',
            template.type === 'income' ? 'type-income' : 'type-expense'
        ));
        meta.appendChild(createCategoryBadge(template.category));

        const amount = document.createElement('span');
        amount.className = template.type === 'income' ? 'amount-income' : 'amount-expense';
        amount.textContent = formatCurrency(template.amount);

        const day = document.createElement('span');
        day.textContent = `Her ayın ${template.day}. günü`;

        meta.appendChild(amount);
        meta.appendChild(day);

        info.appendChild(title);
        info.appendChild(meta);

        const actions = document.createElement('div');
        actions.className = 'recurring-actions';

        const addBtn = document.createElement('button');
        addBtn.className = 'btn-recurring';
        const addedThisMonth = template.lastApplied === currentKey;
        addBtn.textContent = addedThisMonth ? 'Bu ay eklendi' : 'Bu Ay Ekle';
        addBtn.disabled = addedThisMonth;
        addBtn.onclick = () => addRecurringNow(template.id);

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn-delete';
        deleteBtn.textContent = 'Sil';
        deleteBtn.onclick = () => deleteRecurringTemplate(template.id);

        actions.appendChild(addBtn);
        actions.appendChild(deleteBtn);

        item.appendChild(info);
        item.appendChild(actions);
        recurringListEl.appendChild(item);
    });
}

transactionForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const amount = parseFloat(amountInput.value);
    const description = descriptionInput.value.trim();
    const category = categoryInput.value;

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        return;
    }

    if (editingId !== null) {
        const transaction = transactions.find(t => t.id === editingId);
        if (transaction) {
            transaction.type = typeInput.value;
            transaction.category = category;
            transaction.amount = amount;
            transaction.description = description;
        }
    } else {
        transactions.push({
            id: createId(),
            type: typeInput.value,
            category: category,
            amount: amount,
            description: description,
            date: new Date().toISOString()
        });
    }

    saveTransactions();
    resetForm();
    renderTransactions();
    amountInput.focus();
});

cancelBtn.addEventListener('click', resetForm);

filterSearchInput.addEventListener('input', renderTransactions);
filterTypeSelect.addEventListener('change', renderTransactions);
filterPeriodSelect.addEventListener('change', renderTransactions);

clearFiltersBtn.addEventListener('click', () => {
    filterSearchInput.value = '';
    filterTypeSelect.value = 'all';
    filterPeriodSelect.value = 'all';
    renderTransactions();
});

saveLimitBtn.addEventListener('click', () => {
    const value = parseFloat(limitInput.value);

    if (!Number.isFinite(value) || value <= 0) {
        monthlyLimit = null;
        localStorage.removeItem(MONTHLY_LIMIT_KEY);
        limitInput.value = '';
    } else {
        monthlyLimit = value;
        localStorage.setItem(MONTHLY_LIMIT_KEY, String(value));
        limitInput.value = value;
    }

    updateBudget();
});

recurringForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const amount = parseFloat(recurringAmountInput.value);
    const description = recurringDescriptionInput.value.trim();
    const dayValue = parseInt(recurringDayInput.value, 10);

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        return;
    }

    recurringTemplates.push({
        id: createId(),
        type: recurringTypeInput.value,
        category: recurringCategoryInput.value,
        amount: amount,
        description: description,
        day: Number.isInteger(dayValue) ? Math.min(31, Math.max(1, dayValue)) : 1,
        auto: recurringAutoInput.checked,
        lastApplied: null
    });

    saveRecurringTemplates();
    renderRecurringTemplates();
    recurringForm.reset();
    recurringDayInput.value = 1;
});

applyRecurringTransactions();
limitInput.value = monthlyLimit !== null ? monthlyLimit : '';
renderRecurringTemplates();
renderTransactions();
