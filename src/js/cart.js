// cart.js - 购物车页脚本：渲染列表、删除、更新数量、清空、总金额计算
$(function () {
    // 更新角标
    $("#cart-count").text(cartCount());

    function renderCart() {
        const cart = loadCart();
        const $list = $("#cart-list");
        $list.empty();

        if (!cart || cart.length === 0) {
            $list.append(`<div class="card"><p>购物车为空。前往 <a href="index.html">首页</a> 选购。</p></div>`);
            $("#cart-total").text("0.00");
            return;
        }

        // 对每个购物车项渲染
        let total = 0;
        cart.forEach(item => {
            const prod = PRODUCTS.find(p => p.id === item.id);
            if (!prod) return;
            const subtotal = prod.price * item.qty;
            total += subtotal;

            const $item = $(`
        <div class="cart-item">
          <img src="${prod.thumb}" alt="${escapeHtml(prod.name)}">
          <div style="flex:1;">
            <div style="font-weight:600;">${escapeHtml(prod.name)}</div>
            <div style="color:var(--muted); margin-top:6px;">单价：¥${prod.price.toFixed(2)} &nbsp; 小计：¥<span class="item-subtotal">${subtotal.toFixed(2)}</span></div>
          </div>
          <div style="display:flex; flex-direction:column; gap:8px; align-items:flex-end;">
            <div>
              <button class="btn btn-light qty-minus" data-id="${prod.id}">-</button>
              <input type="number" class="item-qty" data-id="${prod.id}" value="${item.qty}" min="1" style="width:60px; text-align:center; padding:6px; border-radius:6px; border:1px solid #ddd;">
              <button class="btn btn-light qty-plus" data-id="${prod.id}">+</button>
            </div>
            <div>
              <button class="btn btn-danger btn-delete" data-id="${prod.id}">删除</button>
            </div>
          </div>
        </div>
      `);
            $list.append($item);
        });

        $("#cart-total").text(total.toFixed(2));
    }

    // 首次渲染
    renderCart();

    // 事件委托：数量加减
    $("#cart-list").on("click", ".qty-plus", function () {
        const id = parseInt($(this).attr("data-id"));
        const $input = $(`.item-qty[data-id="${id}"]`);
        let v = parseInt($input.val()) || 1;
        v += 1;
        $input.val(v).trigger("change");
    });
    $("#cart-list").on("click", ".qty-minus", function () {
        const id = parseInt($(this).attr("data-id"));
        const $input = $(`.item-qty[data-id="${id}"]`);
        let v = parseInt($input.val()) || 1;
        v = Math.max(1, v - 1);
        $input.val(v).trigger("change");
    });

    // 直接修改输入框
    $("#cart-list").on("change", ".item-qty", function () {
        const id = parseInt($(this).attr("data-id"));
        let v = parseInt($(this).val());
        if (!v || v < 1) v = 1;
        $(this).val(v);
        setCartItem(id, v);
        // 更新小计与总额
        updateTotals();
        $("#cart-count").text(cartCount());
    });

    // 删除项
    $("#cart-list").on("click", ".btn-delete", function () {
        const id = parseInt($(this).attr("data-id"));
        setCartItem(id, 0);
        renderCart();
        $("#cart-count").text(cartCount());
    });

    // 清空购物车
    $("#clear-cart").on("click", function () {
        if (!confirm("确定要清空购物车吗？")) return;
        clearCart();
        renderCart();
        $("#cart-count").text(0);
    });

    // 结算（示例）
    $("#checkout").on("click", function () {
        alert("示例结算：购物车数据不会发送到真实服务器。\n您可以在本地扩展结算功能。");
    });

    function updateTotals() {
        const cart = loadCart();
        let total = 0;
        cart.forEach(item => {
            const prod = PRODUCTS.find(p => p.id === item.id);
            if (!prod) return;
            total += prod.price * item.qty;
            // 更新对应小计显示
            $(`.item-qty[data-id="${item.id}"]`).closest(".cart-item").find(".item-subtotal").text((prod.price * item.qty).toFixed(2));
        });
        $("#cart-total").text(total.toFixed(2));
    }

    /* 辅助：渲染页面时更新一次 totals（防止直接操作 localStorage） */
    updateTotals();
});

/* 简单转义 */
function escapeHtml(s) {
    if (!s) return "";
    return String(s).replace(/[&<>"']/g, function (m) {
        return ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[m];
    });
}
document.getElementById("addToCart").addEventListener("click", function() {
    const quantity = parseInt(document.getElementById("quantity").value);
    // ...（原有代码）
});
// ////////// 扩展功能开始：表单验证和错误提示 //////////
document.getElementById("addToCart").addEventListener("click", function(e) {
    const quantity = parseInt(document.getElementById("quantity").value);
    if (isNaN(quantity) || quantity <= 0) {
        document.getElementById("errorMsg").style.display = "block";
        e.preventDefault();
        return;
    } else {
        document.getElementById("errorMsg").style.display = "none";
    }
});
// ////////// 扩展功能结束 //////////
