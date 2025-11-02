
// detail.js - 商品详情页脚本

$(function () {
    // ======= 产品数据加载 =======
    function loadProducts() {
        const raw = localStorage.getItem("myshop_products");
        if (raw) {
            try {
                return JSON.parse(raw);
            } catch (e) { console.error("解析商品列表失败", e); }
        }
        return PRODUCTS.slice();
    }

    const allProducts = loadProducts();

    // ======= 获取 URL 参数 =======
    const params = new URLSearchParams(window.location.search);
    const pid = parseInt(params.get("id"));
    const product = allProducts.find(p => p.id === pid);

    $("#cart-count").text(cartCount());

    if (!product) {
        $("#product-detail").html(`<div class="card"><p>未找到商品。</p></div>`);
        return;
    }

    // ======= 渲染商品详情 =======
    const $detail = $(`
    <div class="card">
      <img src="${product.image}" alt="${escapeHtml(product.name)}">
    </div>
    <div>
      <h2>${escapeHtml(product.name)}</h2>
      <p class="price">¥${product.price.toFixed(2)}</p>
      <p class="muted">${escapeHtml(product.description)}</p>

      <div class="qty-control">
        <button id="qty-decrease" class="btn btn-light">-</button>
        <input id="qty-input" type="number" value="1" min="1" style="width:60px; text-align:center; padding:6px; border-radius:6px; border:1px solid #ddd;">
        <button id="qty-increase" class="btn btn-light">+</button>
      </div>

      <div style="margin-top:12px;">
        <button id="add-cart" class="btn btn-primary">加入购物车</button>
        <a href="cart.html" class="btn btn-light" style="margin-left:8px;">查看购物车</a>
      </div>
    </div>
  `);
    $("#product-detail").append($detail);

    // ======= 数量按钮 =======
    $("#qty-decrease").on("click", function () {
        const $inp = $("#qty-input");
        let v = parseInt($inp.val()) || 1;
        $inp.val(Math.max(1, v - 1));
    });
    $("#qty-increase").on("click", function () {
        const $inp = $("#qty-input");
        let v = parseInt($inp.val()) || 1;
        $inp.val(v + 1);
    });
    $("#qty-input").on("change", function () {
        let v = parseInt($(this).val());
        if (!v || v < 1) $(this).val(1);
    });

    // ======= 加入购物车 =======
    $("#add-cart").on("click", function () {
        const qty = parseInt($("#qty-input").val()) || 1;
        addToCart(product.id, qty);
        $("#cart-count").text(cartCount());
        $(this).text("已加入").prop("disabled", true);
        const btn = $(this);
        setTimeout(() => { btn.text("加入购物车").prop("disabled", false); }, 800);
    });

});

/* 简单转义 */
function escapeHtml(s) {
    if (!s) return "";
    return String(s).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[m]);
}
