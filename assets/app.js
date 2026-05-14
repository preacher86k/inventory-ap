(function () {
    'use strict';

    let editingId = null;
    let currentProducts = [];

    const form = document.getElementById('product-form');
    const productNameInput = document.getElementById('product_name');
    const quantityInput = document.getElementById('quantity');
    const priceInput = document.getElementById('price');
    const tableBody = document.getElementById('table-body');
    const tableFooter = document.getElementById('table-footer');
    const itemCount = document.getElementById('item-count');
    const formError = document.getElementById('form-error');
    const submitBtnText = document.getElementById('submit-btn-text');
    const submitSpinner = document.getElementById('submit-spinner');
    const submitBtn = document.getElementById('submit-btn');
    const formTitle = document.getElementById('form-title');
    const formModeBadge = document.getElementById('form-mode-badge');
    const cancelBtn = document.getElementById('cancel-edit');

    function showToast(message, type) {
        type = type || 'success';
        const container = document.getElementById('toast-container');
        const toastEl = document.createElement('div');
        toastEl.className = 'toast align-items-center text-bg-' + type + ' border-0';
        toastEl.setAttribute('role', 'alert');
        toastEl.setAttribute('aria-live', 'assertive');
        toastEl.setAttribute('aria-atomic', 'true');
        toastEl.innerHTML =
            '<div class="d-flex">' +
            '<div class="toast-body">' + message + '</div>' +
            '<button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>' +
            '</div>';
        container.appendChild(toastEl);
        var bsToast = new bootstrap.Toast(toastEl, { delay: 3000 });
        bsToast.show();
        toastEl.addEventListener('hidden.bs.toast', function () {
            toastEl.remove();
        });
    }

    function setLoading(isLoading) {
        if (isLoading) {
            submitBtn.disabled = true;
            submitBtnText.textContent = 'Saving...';
            submitSpinner.classList.remove('d-none');
        } else {
            submitBtn.disabled = false;
            submitBtnText.textContent = editingId ? 'Update' : 'Submit';
            submitSpinner.classList.add('d-none');
        }
    }

    function showFormError(msg) {
        if (msg) {
            formError.textContent = msg;
            formError.classList.add('visible');
        } else {
            formError.textContent = '';
            formError.classList.remove('visible');
        }
    }

    function resetValidation() {
        document.querySelectorAll('.is-invalid').forEach(function (el) {
            el.classList.remove('is-invalid');
        });
        showFormError(null);
    }

    function getFormData() {
        return {
            product_name: productNameInput.value.trim(),
            quantity: quantityInput.value,
            price: priceInput.value,
        };
    }

    function validateForm(data) {
        let valid = true;
        resetValidation();

        if (!data.product_name) {
            document.getElementById('product_name').classList.add('is-invalid');
            valid = false;
        }
        if (data.quantity === '' || isNaN(data.quantity) || Number(data.quantity) < 0) {
            document.getElementById('quantity').classList.add('is-invalid');
            valid = false;
        }
        if (data.price === '' || isNaN(data.price) || Number(data.price) < 0) {
            document.getElementById('price').classList.add('is-invalid');
            valid = false;
        }
        return valid;
    }

    function resetForm() {
        form.reset();
        resetValidation();
        editingId = null;
        formTitle.textContent = 'Add Product';
        formModeBadge.style.display = 'none';
        cancelBtn.style.display = 'none';
        submitBtnText.textContent = 'Submit';
        document.getElementById('form-card').classList.remove('border-warning');
    }

    function formatCurrency(amount) {
        return '$' + Number(amount).toFixed(2);
    }

    function formatDate(datetime) {
        if (!datetime) return '-';
        var d = new Date(datetime.replace(' ', 'T'));
        var options = {
            year: 'numeric', month: 'short', day: 'numeric',
            hour: '2-digit', minute: '2-digit'
        };
        return d.toLocaleDateString('en-US', options);
    }

    function renderTable(products) {
        currentProducts = products;
        tableBody.innerHTML = '';
        tableFooter.innerHTML = '';

        if (!products || products.length === 0) {
            tableBody.innerHTML =
                '<tr><td colspan="6"><div class="empty-state"><p>No products yet. Add one above!</p></div></td></tr>';
            itemCount.textContent = '0';
            return;
        }

        var html = '';
        var grandTotal = 0;

        for (var i = 0; i < products.length; i++) {
            var p = products[i];
            var total = Number(p.total_value) || (Number(p.quantity) * Number(p.price));
            grandTotal += total;
            html +=
                '<tr>' +
                '<td>' + escapeHtml(p.product_name) + '</td>' +
                '<td>' + p.quantity + '</td>' +
                '<td>' + formatCurrency(p.price) + '</td>' +
                '<td>' + formatDate(p.datetime_submitted) + '</td>' +
                '<td>' + formatCurrency(total) + '</td>' +
                '<td class="text-end">' +
                '<button class="btn btn-sm btn-outline-primary badge-edit" data-id="' + p.id + '">Edit</button>' +
                '</td>' +
                '</tr>';
        }

        tableBody.innerHTML = html;

        var footerHtml =
            '<tr class="grand-total-row">' +
            '<td colspan="4" class="text-end fw-bold">Grand Total:</td>' +
            '<td colspan="2">' + formatCurrency(grandTotal) + '</td>' +
            '</tr>';
        tableFooter.innerHTML = footerHtml;

        itemCount.textContent = products.length;

        document.querySelectorAll('.badge-edit').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                var id = parseInt(this.getAttribute('data-id'), 10);
                startEdit(id);
            });
        });
    }

    function escapeHtml(text) {
        var div = document.createElement('div');
        div.appendChild(document.createTextNode(text));
        return div.innerHTML;
    }

    function loadProducts() {
        fetch('fetch.php')
            .then(function (res) { return res.json(); })
            .then(function (json) {
                if (json.success) {
                    renderTable(json.data);
                }
            })
            .catch(function () {
                showToast('Failed to load products.', 'danger');
            });
    }

    function startEdit(id) {
        var product = null;
        for (var i = 0; i < currentProducts.length; i++) {
            if (currentProducts[i].id === id) {
                product = currentProducts[i];
                break;
            }
        }
        if (!product) {
            showToast('Product not found.', 'danger');
            return;
        }

        editingId = id;
        productNameInput.value = product.product_name;
        quantityInput.value = product.quantity;
        priceInput.value = product.price;
        resetValidation();

        formTitle.textContent = 'Edit Product';
        formModeBadge.style.display = 'inline-block';
        cancelBtn.style.display = 'inline-block';
        submitBtnText.textContent = 'Update';
        document.getElementById('form-card').classList.add('border-warning');

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function handleSubmit(e) {
        e.preventDefault();
        showFormError(null);

        var data = getFormData();

        if (!validateForm(data)) {
            return;
        }

        setLoading(true);

        var payload = {
            product_name: data.product_name,
            quantity: Number(data.quantity),
            price: Number(data.price),
        };

        var url, method;
        if (editingId) {
            payload.id = editingId;
            url = 'edit.php';
        } else {
            url = 'save.php';
        }

        fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        })
            .then(function (res) {
                return res.json().then(function (json) {
                    return { status: res.status, json: json };
                });
            })
            .then(function (result) {
                setLoading(false);
                if (result.json.success) {
                    var msg = editingId ? 'Product updated successfully!' : 'Product added successfully!';
                    showToast(msg, 'success');
                    resetForm();
                    loadProducts();
                } else {
                    showFormError(result.json.error || 'An error occurred.');
                    showToast(result.json.error || 'An error occurred.', 'danger');
                }
            })
            .catch(function () {
                setLoading(false);
                showFormError('Network error. Please try again.');
                showToast('Network error. Please try again.', 'danger');
            });
    }

    cancelBtn.addEventListener('click', function () {
        resetForm();
    });

    form.addEventListener('submit', handleSubmit);

    loadProducts();

})();
