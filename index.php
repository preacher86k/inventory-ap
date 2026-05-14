<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inventory Management</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="assets/style.css">
</head>
<body>

<div class="header">
    <div class="container">
        <h1><i class="bi bi-box-seam me-2"></i>Inventory Management</h1>
    </div>
</div>

<div class="container">

    <div class="row">
        <div class="col-lg-8 col-xl-6">

            <div class="card" id="form-card">
                <div class="card-header">
                    <span id="form-title">Add Product</span>
                    <span id="form-mode-badge" class="badge bg-warning text-dark" style="display:none;">Editing</span>
                </div>
                <div class="card-body">
                    <form id="product-form" novalidate>
                        <div class="mb-3">
                            <label for="product_name" class="form-label">Product Name</label>
                            <input type="text" class="form-control" id="product_name" name="product_name" required>
                            <div class="invalid-feedback" id="product_name-error">Please enter a product name.</div>
                        </div>

                        <div class="row">
                            <div class="col-md-6 mb-3">
                                <label for="quantity" class="form-label">Quantity in Stock</label>
                                <input type="number" class="form-control" id="quantity" name="quantity" min="0" step="1" required>
                                <div class="invalid-feedback" id="quantity-error">Please enter a valid quantity.</div>
                            </div>
                            <div class="col-md-6 mb-3">
                                <label for="price" class="form-label">Price per Item</label>
                                <input type="number" class="form-control" id="price" name="price" min="0" step="0.01" required>
                                <div class="invalid-feedback" id="price-error">Please enter a valid price.</div>
                            </div>
                        </div>

                        <div class="form-actions">
                            <button type="submit" class="btn btn-primary btn-submit" id="submit-btn">
                                <span id="submit-btn-text">Submit</span>
                                <span class="spinner-border spinner-border-sm ms-1 d-none" id="submit-spinner" role="status"></span>
                            </button>
                            <button type="button" class="btn btn-outline-secondary btn-cancel" id="cancel-edit">Cancel</button>
                        </div>
                        <div class="form-error" id="form-error"></div>
                    </form>
                </div>
            </div>

        </div>
    </div>

    <div class="table-container">
        <div class="card">
            <div class="card-header">
                Inventory Records
                <span class="badge bg-secondary" id="item-count">0</span>
            </div>
            <div class="card-body p-0">
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0" id="product-table">
                        <thead>
                            <tr>
                                <th>Product Name</th>
                                <th>Quantity in Stock</th>
                                <th>Price per Item</th>
                                <th>Datetime Submitted</th>
                                <th>Total Value</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody id="table-body">
                            <tr>
                                <td colspan="6">
                                    <div class="empty-state">
                                        <p>No products yet. Add one above!</p>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                        <tfoot id="table-footer"></tfoot>
                    </table>
                </div>
            </div>
        </div>
    </div>

</div>

<div class="toast-container" id="toast-container"></div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
<script src="assets/app.js"></script>
</body>
</html>
