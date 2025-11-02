/**
 * 公共产品数据文件
 * 便于多页面共享产品信息（id、name、price、image、description）
 *
 * 注意：真实项目中这些数据通常来自后端 API。
 */

const PRODUCTS = [
    {
        id: 1,
        name: "轻巧蓝牙耳机",
        price: 199.00,
        image: "https://picsum.photos/id/1010/600/400",
        thumb: "https://picsum.photos/id/1010/240/160",
        description: "高清音质，轻量便携，长续航，支持蓝牙5.2。适合通勤与运动使用。"
    },
    {
        id: 2,
        name: "便携充电宝 10000mAh",
        price: 129.00,
        image: "https://picsum.photos/id/1011/600/400",
        thumb: "https://picsum.photos/id/1011/240/160",
        description: "小体积大容量，双向快充，支持多种设备充电。"
    },
    {
        id: 3,
        name: "时尚双肩包",
        price: 259.00,
        image: "https://picsum.photos/id/1012/600/400",
        thumb: "https://picsum.photos/id/1012/240/160",
        description: "防泼水面料，简约大方，多隔层设计，适合日常与旅行。"
    },
    {
        id: 4,
        name: "智能手环",
        price: 149.00,
        image: "https://picsum.photos/id/1020/600/400",
        thumb: "https://picsum.photos/id/1020/240/160",
        description: "心率监测、睡眠监测、运动记录与消息提醒。"
    },
    {
        id: 5,
        name: "家用无线鼠标",
        price: 59.00,
        image: "https://picsum.photos/id/1050/600/400",
        thumb: "https://picsum.photos/id/1050/240/160",
        description: "人体工程学设计，长电池寿命，适合办公与学习。"
    },
    {
        id: 6,
        name: "迷你台灯",
        price: 89.00,
        image: "https://picsum.photos/id/1040/600/400",
        thumb: "https://picsum.photos/id/1040/240/160",
        description: "三档亮度可调，护眼光源，USB供电，便于携带。"
    }
];

// 本地存储购物车的 key
const CART_KEY = "myshop_cart";

/* 通用工具函数 */

/**
 * 从 localStorage 获取购物车数据，返回格式：
 * [{id: 1, qty: 2}, ...]
 */
function loadCart() {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    try {
        return JSON.parse(raw) || [];
    } catch (e) {
        console.error("解析购物车数据失败", e);
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

/**
 * 计算购物车商品总件数
 */
function cartCount() {
    const cart = loadCart();
    return cart.reduce((s, it) => s + (it.qty || 0), 0);
}

/**
 * 添加商品到购物车（合并数量）
 * @param {Number} productId
 * @param {Number} qty
 */
function addToCart(productId, qty = 1) {
    if (qty <= 0) return;
    const cart = loadCart();
    const idx = cart.findIndex(it => it.id === productId);
    if (idx >= 0) {
        cart[idx].qty += qty;
    } else {
        cart.push({ id: productId, qty });
    }
    saveCart(cart);
}

/**
 * 设置购物车中某商品数量（0 则删除）
 */
function setCartItem(productId, qty) {
    let cart = loadCart();
    const idx = cart.findIndex(it => it.id === productId);
    if (idx >= 0) {
        if (qty <= 0) {
            cart.splice(idx, 1);
        } else {
            cart[idx].qty = qty;
        }
    } else if (qty > 0) {
        cart.push({ id: productId, qty });
    }
    saveCart(cart);
}

/**
 * 清空购物车
 */
function clearCart() {
    localStorage.removeItem(CART_KEY);
}
