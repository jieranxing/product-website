function loadProducts() {
    const raw = localStorage.getItem("myshop_products");
    if (raw) {
        try {
            const list = JSON.parse(raw);
            if (Array.isArray(list) && list.length > 0) return list;
        } catch (e) {
            console.error("解析商品列表失败", e);
        }
    }
    localStorage.setItem("myshop_products", JSON.stringify(PRODUCTS));
    return PRODUCTS.slice();
}

function saveProducts(list) {
    localStorage.setItem("myshop_products", JSON.stringify(list));
}

// ========== 页面初始化 ==========
$(document).ready(function () {
    // 判断当前页面类型
    if ($("#product-grid").length) {
        initIndexPage();
    } else if ($("#product-detail").length) {
        initDetailPage();
    }
});

// ========== 首页逻辑 ==========
function initIndexPage() {
    let products = loadProducts();

    // 渲染商品
    renderProducts(products);

    // 搜索功能
    $("#searchBtn").on("click", function () {
        const keyword = $("#searchInput").val().trim().toLowerCase();
        const result = products.filter(p =>
            p.name.toLowerCase().includes(keyword)
        );
        renderProducts(result);
        if (result.length === 0) {
            showError("未找到相关商品");
        }
    });

    // 添加商品
    $("#add-product-form").on("submit", function (e) {
        e.preventDefault();
        const name = $("#newName").val().trim();
        const price = parseFloat($("#newPrice").val());
        const image = $("#newImage").val().trim();
        const desc = $("#newDesc").val().trim() || "暂无详细介绍";

        if (!name || isNaN(price) || price <= 0) {
            showError("请输入有效的商品名称与价格！");
            return;
        }

        const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
        const newProduct = {
            id: newId,
            name,
            price,
            image: image || `https://picsum.photos/600/400?random=${newId}`,
            thumb: image || `https://picsum.photos/240/160?random=${newId}`,
            description: desc
        };

        products.push(newProduct);
        saveProducts(products);
        renderProducts(products);
        showSuccess("新增商品成功！");
        $("#add-product-form")[0].reset();
    });
}

// 渲染商品卡片
function renderProducts(list) {
    const grid = $("#product-grid");
    grid.empty();

    if (!list || list.length === 0) {
        grid.html("<p>暂无商品。</p>");
        return;
    }

    // list.forEach(p => {
    //     const card = `
    //     <div class="product-card">
    //         <img src="${p.thumb}" alt="${p.name}">
    //         <h3>${p.name}</h3>
    //         <p>￥${p.price.toFixed(2)}</p>
    //         <button class="view-btn" data-id="${p.id}">查看详情</button>
    //         <button class="add-cart-btn" data-id="${p.id}">加入购物车</button>
    //     </div>`;
    //     grid.append(card);
    // });
    list.forEach(p => {
        const card = `
        <div class="product-card">
            <img src="${p.thumb}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>￥${p.price.toFixed(2)}</p>
            <div class="actions">
                <button class="view-btn" data-id="${p.id}">查看详情</button>
                <button class="add-cart-btn" data-id="${p.id}">加入购物车</button>
                <button class="delete-btn btn-danger" data-id="${p.id}">删除商品</button>
            </div>
        </div>`;
        grid.append(card);
    });

    // 删除商品
    $(".delete-btn").on("click", function () {
        const id = $(this).data("id");
        if (!confirm("确定要删除该商品吗？")) return;

        let products = loadProducts();
        products = products.filter(p => p.id !== id);
        saveProducts(products);

        renderProducts(products); // 重新渲染页面
        showSuccess("商品已删除！");
    });


    // 查看详情按钮
    $(".view-btn").on("click", function () {
        const id = $(this).data("id");
        window.location.href = `detail.html?id=${id}`;
    });

    // 加入购物车
    $(".add-cart-btn").on("click", function () {
        const id = $(this).data("id");
        addToCart(id, 1);
        alert("商品已加入购物车！");
    });
}

// ========== 详情页逻辑 ==========
function initDetailPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get("id"));
    const products = loadProducts();
    const product = products.find(p => p.id === id);

    if (!product) {
        $("#product-detail").html("<p>未找到该商品。</p>");
        return;
    }

    $("#product-detail").html(`
        <div class="detail-box">
            <img src="${product.image}" alt="${product.name}">
            <h2>${product.name}</h2>
            <p class="price">￥${product.price.toFixed(2)}</p>
            <p class="desc">${product.description}</p>
            <div class="qty-box">
                <label>数量：</label>
                <input type="number" id="quantity" value="1" min="1">
            </div>
            <button id="addToCartBtn">加入购物车</button>
            <a href="index.html" class="back-link">返回首页</a>
        </div>
    `);

    $("#addToCartBtn").on("click", function () {
        const qty = parseInt($("#quantity").val());
        if (isNaN(qty) || qty <= 0) {
            showError("请输入正确的购买数量！");
            return;
        }
        addToCart(product.id, qty);
        showSuccess("成功加入购物车！");
    });
}

// ========== 提示函数 ==========
function showError(msg) {
    const box = $("<div class='error-msg'></div>").text(msg);
    $("body").append(box);
    box.fadeIn(200).delay(2000).fadeOut(400, function () {
        $(this).remove();
    });
}

function showSuccess(msg) {
    const box = $("<div class='success-msg'></div>").text(msg);
    $("body").append(box);
    box.fadeIn(200).delay(2000).fadeOut(400, function () {
        $(this).remove();
    });
}
