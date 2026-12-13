import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient";
import {
  ArrowRight,
  ShoppingBag,
  Sparkles,
  Menu,
  X,
  Plus,
  Minus,
  PhoneCall,
  Copy,
  Check,
} from "lucide-react";

const SHOP_CONTACTS = [
  { label: "Shop 1", phone: "9000000003", whatsapp: false },
  { label: "Shop 2", phone: "9000000004", whatsapp: false },
  { label: "Shop 3", phone: "9000000005", whatsapp: false },
  { label: "Shop 4", phone: "9000000006", whatsapp: false },
];

// Demo WhatsApp numbers. Replace these later with the real shop WhatsApp numbers.
const WHATSAPP_NUMBERS = ["919000000001", "919000000002"];

// Replace this with the shop's real UPI ID before taking live payments.
const UPI_ID = "velvetscoop@upi";

const flavours = [
  {
    name: "Velvet Chocolate",
    description: "Rich Belgian chocolate with silky cocoa swirls.",
    price: 149,
    className: "chocolate",
    image: "/flavours/01-velvet-chocolate.png",
    ingredients: "Fresh milk, cream, Belgian cocoa, dark chocolate, cane sugar.",
    sizes: ["100 ml", "500 ml", "1 litre"],
    sizePrices: { "100 ml": 79, "500 ml": 149, "1 litre": 269 },
  },
  {
    name: "Mango Bliss",
    description: "Sun-ripened mango folded into creamy ice cream.",
    price: 139,
    className: "mango",
    image: "/flavours/02-mango-bliss.png",
    ingredients: "Fresh milk, cream, Alphonso mango pulp, cane sugar.",
    sizes: ["100 ml", "500 ml", "1 litre"],
    sizePrices: { "100 ml": 69, "500 ml": 139, "1 litre": 249 },
  },
  {
    name: "Strawberry Dream",
    description: "Fresh strawberry flavour with a delicate creamy finish.",
    price: 149,
    className: "strawberry",
    image: "/flavours/03-strawberry-dream.png",
    ingredients: "Fresh milk, cream, strawberries, cane sugar, vanilla.",
    sizes: ["100 ml", "500 ml", "1 litre"],
    sizePrices: { "100 ml": 79, "500 ml": 149, "1 litre": 269 },
  },
  {
    name: "Vanilla Bean",
    description: "Smooth vanilla ice cream made with real vanilla beans.",
    price: 129,
    className: "vanilla",
    image: "/flavours/04-vanilla-bean.png",
    ingredients: "Fresh milk, cream, real vanilla beans, cane sugar.",
    sizes: ["100 ml", "500 ml", "1 litre"],
    sizePrices: { "100 ml": 69, "500 ml": 129, "1 litre": 239 },
  },
  {
    name: "Butterscotch Crunch",
    description: "Creamy butterscotch ice cream with delicious crunchy pieces.",
    price: 149,
    className: "butterscotch",
    image: "/flavours/05-butterscotch-crunch.png",
    ingredients: "Fresh milk, cream, caramel, butterscotch praline, cane sugar.",
    sizes: ["100 ml", "500 ml", "1 litre"],
    sizePrices: { "100 ml": 79, "500 ml": 149, "1 litre": 269 },
  },
  {
    name: "Pistachio Cream",
    description: "Rich and creamy pistachio ice cream with a nutty finish.",
    price: 159,
    className: "pistachio",
    image: "/flavours/06-pistachio-cream.png",
    ingredients: "Fresh milk, cream, roasted pistachios, cane sugar, vanilla.",
    sizes: ["100 ml", "500 ml", "1 litre"],
    sizePrices: { "100 ml": 89, "500 ml": 159, "1 litre": 289 },
  },
  {
    name: "Blueberry Cheesecake",
    description: "Sweet blueberry ice cream with a smooth cheesecake twist.",
    price: 169,
    className: "blueberry",
    image: "/flavours/07-blueberry-cheesecake.png",
    ingredients: "Fresh milk, cream, blueberries, cream cheese, biscuit crumble.",
    sizes: ["100 ml", "500 ml", "1 litre"],
    sizePrices: { "100 ml": 99, "500 ml": 169, "1 litre": 299 },
  },
  {
    name: "Coffee Caramel",
    description: "Bold coffee blended with silky golden caramel.",
    price: 159,
    className: "coffee",
    image: "/flavours/08-coffee-caramel.png",
    ingredients: "Fresh milk, cream, espresso coffee, caramel, cane sugar.",
    sizes: ["100 ml", "500 ml", "1 litre"],
    sizePrices: { "100 ml": 89, "500 ml": 159, "1 litre": 289 },
  },
  {
    name: "Cookies & Cream",
    description: "Creamy vanilla ice cream packed with chocolate cookie pieces.",
    price: 149,
    className: "cookies",
    image: "/flavours/09-cookies-cream.png",
    ingredients: "Fresh milk, cream, vanilla, chocolate cookie pieces, cane sugar.",
    sizes: ["100 ml", "500 ml", "1 litre"],
    sizePrices: { "100 ml": 79, "500 ml": 149, "1 litre": 269 },
  },
  {
    name: "Salted Caramel",
    description: "Buttery caramel balanced with a delicate touch of sea salt.",
    price: 159,
    className: "caramel",
    image: "/flavours/10-salted-caramel.png",
    ingredients: "Fresh milk, cream, caramel, sea salt, cane sugar.",
    sizes: ["100 ml", "500 ml", "1 litre"],
    sizePrices: { "100 ml": 89, "500 ml": 159, "1 litre": 289 },
  },
];

/* =========================
   INSTAGRAM ICON
========================= */
function InstagramIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="17.5"
        cy="6.5"
        r="1.2"
        fill="currentColor"
      />
    </svg>
  );
}

/* =========================
   EMAIL ICON
========================= */
function EmailIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M4 7L12 13L20 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* =========================
   LOCATION ICON
========================= */
function LocationIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20 10C20 15.5 12 21 12 21C12 21 4 15.5 4 10C4 5.58 7.58 2 12 2C16.42 2 20 5.58 20 10Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="10"
        r="2.5"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

/* =========================
   PHONE ICON
========================= */
function PhoneIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.5 3.5L9 3L11 8L8.5 9.5C9.6 11.8 12.2 14.4 14.5 15.5L16 13L21 15L20.5 17.5C20.2 19.2 18.7 20.5 17 20.5C9.5 20.5 3.5 14.5 3.5 7C3.5 5.3 4.8 3.8 6.5 3.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M20 11.6C20 16.02 16.42 19.6 12 19.6C10.76 19.6 9.6 19.32 8.58 18.82L4 20L5.2 15.58C4.44 14.46 4 13.1 4 11.6C4 7.18 7.58 3.6 12 3.6C16.42 3.6 20 7.18 20 11.6Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 8.6C9.35 8.35 9.7 8.4 9.9 8.72L10.7 10.05C10.86 10.31 10.83 10.63 10.63 10.84L10.13 11.37C10.68 12.43 11.47 13.22 12.53 13.77L13.06 13.27C13.27 13.07 13.59 13.04 13.85 13.2L15.18 14C15.5 14.2 15.55 14.55 15.3 14.8L14.77 15.33C14.42 15.68 13.88 15.82 13.39 15.7C10.65 15.01 8.49 12.85 7.8 10.11C7.68 9.62 7.82 9.08 8.17 8.73L9.1 8.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* =========================
   ICE CREAM
========================= */
function IceCream({ small = false }) {
  return (
    <motion.div
      className={`ice-cream ${small ? "ice-cream-small" : ""}`}
      animate={{
        y: [0, -18, 0],
        rotate: [-2, 2, -2],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="scoop scoop-top">
        <span />
      </div>

      <div className="scoop scoop-middle">
        <span />
      </div>

      <div className="scoop scoop-bottom">
        <span />
      </div>

      <div className="cone">
        <div className="cone-lines" />
      </div>
    </motion.div>
  );
}


const ORDER_STATUSES = ["New", "Confirmed", "Preparing", "Out for delivery", "Delivered", "Cancelled"];
const PAYMENT_STATUSES = ["Pending", "Paid", "Pay on Delivery", "Unverified"];

const getStatusIndex = (status) => ORDER_STATUSES.indexOf(status);

const getNextStatus = (status) => {
  const index = getStatusIndex(status);
  if (index < 0 || index >= ORDER_STATUSES.length - 2) return null;
  return ORDER_STATUSES[index + 1];
};

const createStatusHistory = (order) => {
  if (Array.isArray(order.statusHistory) && order.statusHistory.length) {
    return order.statusHistory;
  }
  return [{
    status: order.orderStatus || "New",
    at: order.createdAt || new Date().toISOString(),
  }];
};

/* =========================
   ADMIN ORDER DASHBOARD
   Orders are stored in Supabase.
   NOTE: This demo dashboard is not authenticated yet.
========================= */
const dbRowToOrder = (row) => ({
  id: row.order_id,
  createdAt: row.created_at,
  customer: {
    name: row.customer_name,
    phone: row.customer_phone,
    address: row.delivery_address,
    pincode: row.pincode,
    notes: row.order_notes || "",
  },
  items: Array.isArray(row.items) ? row.items : [],
  total: Number(row.total || 0),
  paymentMethod: row.payment_method,
  paymentStatus: row.payment_status,
  orderStatus: row.order_status,
  statusHistory: Array.isArray(row.status_history) ? row.status_history : [],
  _dbId: row.id,
});

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [lastSyncedAt, setLastSyncedAt] = useState(null);

  const loadOrders = async ({ showLoading = false } = {}) => {
    if (showLoading) setLoading(true);
    else setRefreshing(true);

    setError("");

    const { data, error: queryError } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(1000);

    if (queryError) {
      setError(`Could not load orders: ${queryError.message}`);
      setOrders([]);
    } else {
      const mappedOrders = (data || []).map(dbRowToOrder);
      setOrders(mappedOrders);
      setLastSyncedAt(new Date());
    }

    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    let mounted = true;

    loadOrders({ showLoading: true });

    const channel = supabase
      .channel("admin-orders-live")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "orders" },
        () => {
          if (mounted) loadOrders();
        }
      )
      .subscribe();

    const timer = window.setInterval(() => {
      if (mounted && !document.hidden) loadOrders();
    }, 5000);

    const handleFocus = () => {
      if (mounted) loadOrders();
    };

    window.addEventListener("focus", handleFocus);

    return () => {
      mounted = false;
      window.clearInterval(timer);
      window.removeEventListener("focus", handleFocus);
      supabase.removeChannel(channel);
    };
  }, []);

  const updateOrder = async (id, changes) => {
    const existing = orders.find((order) => order.id === id);
    if (!existing) return;

    let statusHistory = createStatusHistory(existing);
    if (changes.orderStatus && changes.orderStatus !== existing.orderStatus) {
      statusHistory = [
        ...statusHistory,
        { status: changes.orderStatus, at: new Date().toISOString() },
      ];
    }

    const updatePayload = {
      order_status: changes.orderStatus ?? existing.orderStatus,
      payment_status: changes.paymentStatus ?? existing.paymentStatus,
      status_history: statusHistory,
    };

    const { error: updateError } = await supabase
      .from("orders")
      .update(updatePayload)
      .eq("order_id", id);

    if (updateError) {
      setError(`Could not update order: ${updateError.message}`);
      return;
    }

    await loadOrders();
  };

  const deleteOrder = async (id) => {
    const { error: deleteError } = await supabase
      .from("orders")
      .delete()
      .eq("order_id", id);

    if (deleteError) {
      setError(`Could not delete order: ${deleteError.message}`);
      return;
    }

    if (selectedOrderId === id) setSelectedOrderId(null);
    await loadOrders();
  };

  const clearOrders = async () => {
    if (!window.confirm("Delete all saved orders from Supabase?")) return;

    const { error: deleteError } = await supabase
      .from("orders")
      .delete()
      .not("order_id", "is", null);

    if (deleteError) {
      setError(`Could not clear orders: ${deleteError.message}`);
      return;
    }

    setSelectedOrderId(null);
    await loadOrders();
  };

  const filteredOrders =
    filter === "all" ? orders : orders.filter((order) => order.orderStatus === filter);

  const totalSales = orders
    .filter((order) => order.paymentStatus === "Paid")
    .reduce((sum, order) => sum + Number(order.total || 0), 0);

  const pendingPayments = orders.filter(
    (order) => order.paymentStatus !== "Paid" && order.paymentMethod === "UPI"
  ).length;

  const activeOrders = orders.filter(
    (order) => !["Delivered", "Cancelled"].includes(order.orderStatus)
  ).length;

  return (
    <main className="admin-page">
      <header className="admin-header">
        <div>
          <div className="admin-kicker">VELVET SCOOP</div>
          <h1>Order dashboard.</h1>
          <p>Manage recent orders, delivery status and payment status.</p>
          <small style={{ display: "block", marginTop: 8, color: "#776660" }}>
            {lastSyncedAt
              ? `Synced ${lastSyncedAt.toLocaleTimeString()}`
              : "Connecting to Supabase…"}
          </small>
        </div>
        <div className="admin-header-actions">
          <button
            type="button"
            className="admin-outline-button"
            onClick={() => loadOrders()}
            disabled={refreshing}
          >
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
          <button
            type="button"
            className="admin-dark-button"
            onClick={() => {
              window.location.href = `${window.location.pathname}#home`;
            }}
          >
            Storefront
          </button>
        </div>
      </header>

      {error && <div className="admin-error">{error}</div>}

      <section className="admin-stats">
        <div className="admin-stat-card"><span>Total orders</span><strong>{orders.length}</strong></div>
        <div className="admin-stat-card"><span>Active orders</span><strong>{activeOrders}</strong></div>
        <div className="admin-stat-card"><span>UPI pending</span><strong>{pendingPayments}</strong></div>
        <div className="admin-stat-card"><span>Paid sales</span><strong>₹{totalSales}</strong></div>
      </section>

      <section className="admin-toolbar">
        <div className="admin-filters">
          {["all", "New", "Confirmed", "Preparing", "Out for delivery", "Delivered", "Cancelled"].map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item === "all" ? "All" : item}
            </button>
          ))}
        </div>
        <button type="button" className="admin-danger-button" onClick={clearOrders}>Clear orders</button>
      </section>

      {loading ? (
        <section className="admin-empty">
          <div className="admin-empty-icon">🍦</div>
          <h2>Loading orders...</h2>
          <p>Fetching orders from Supabase.</p>
        </section>
      ) : filteredOrders.length === 0 ? (
        <section className="admin-empty">
          <div className="admin-empty-icon">🍦</div>
          <h2>No orders yet.</h2>
          <p>Orders saved from the website will appear here automatically.</p>
          <button type="button" className="admin-outline-button" onClick={() => loadOrders()}>Refresh now</button>
        </section>
      ) : (
        <section className="admin-order-list">
          {filteredOrders.map((order) => (
            <article className="admin-order-card" key={order.id}>
              <div className="admin-order-top">
                <div>
                  <span className="admin-order-id">{order.id}</span>
                  <h2>{order.customer?.name || "Customer"}</h2>
                  <p>{order.createdAt ? new Date(order.createdAt).toLocaleString() : "—"}</p>
                </div>
                <strong className="admin-order-total">₹{order.total}</strong>
              </div>

              <div className="admin-order-meta">
                <span>{order.customer?.phone || "—"}</span>
                <span>{order.paymentMethod || "—"}</span>
                <span>{order.items?.length || 0} item(s)</span>
              </div>

              <div className="admin-order-controls">
                <label>
                  Order status
                  <select
                    value={order.orderStatus || "New"}
                    onChange={(event) => updateOrder(order.id, { orderStatus: event.target.value })}
                  >
                    {ORDER_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
                  </select>
                </label>

                {getNextStatus(order.orderStatus || "New") && (
                  <button
                    type="button"
                    className="admin-next-status-button"
                    onClick={() => updateOrder(order.id, { orderStatus: getNextStatus(order.orderStatus || "New") })}
                  >
                    Move to {getNextStatus(order.orderStatus || "New")} <ArrowRight size={15} />
                  </button>
                )}

                <label>
                  Payment
                  <select
                    value={order.paymentStatus || "Pending"}
                    onChange={(event) => updateOrder(order.id, { paymentStatus: event.target.value })}
                  >
                    {PAYMENT_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
                  </select>
                </label>

                <button
                  type="button"
                  className="admin-view-button"
                  onClick={() => setSelectedOrderId(selectedOrderId === order.id ? null : order.id)}
                >
                  {selectedOrderId === order.id ? "Hide details" : "View details"}
                </button>
                <button type="button" className="admin-delete-button" onClick={() => deleteOrder(order.id)}>Delete</button>
              </div>
            </article>
          ))}
        </section>
      )}

      <AnimatePresence>
        {selectedOrderId && (() => {
          const selectedOrder = orders.find((item) => item.id === selectedOrderId);
          if (!selectedOrder) return null;
          return (
            <motion.div
              className="admin-details-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrderId(null)}
            >
              <motion.div
                className="admin-details-modal"
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                onClick={(event) => event.stopPropagation()}
              >
                <header className="admin-details-modal-header">
                  <div>
                    <span>ORDER DETAILS</span>
                    <h2>{selectedOrder.id}</h2>
                    <p>{selectedOrder.createdAt ? new Date(selectedOrder.createdAt).toLocaleString() : "—"}</p>
                  </div>
                  <button type="button" className="admin-details-close" onClick={() => setSelectedOrderId(null)} aria-label="Close order details">
                    <X size={19} />
                  </button>
                </header>

                <div className="admin-details-grid">
                  <div className="admin-details-card">
                    <span>Customer</span>
                    <strong>{selectedOrder.customer?.name || "—"}</strong>
                    <a href={`tel:${selectedOrder.customer?.phone || ""}`}>{selectedOrder.customer?.phone || "—"}</a>
                  </div>
                  <div className="admin-details-card">
                    <span>Payment</span>
                    <strong>{selectedOrder.paymentMethod || "—"}</strong>
                    <em>{selectedOrder.paymentStatus || "Pending"}</em>
                  </div>
                  <div className="admin-details-card admin-details-card-wide">
                    <span>Delivery address</span>
                    <strong>{selectedOrder.customer?.address || "—"}</strong>
                    <small>Pincode: {selectedOrder.customer?.pincode || "—"}</small>
                  </div>
                </div>

                <div className="admin-details-section">
                  <div className="admin-details-section-title"><span>ITEMS</span><strong>₹{selectedOrder.total || 0}</strong></div>
                  <div className="admin-details-items">
                    {(selectedOrder.items || []).map((item) => (
                      <div className="admin-details-item" key={`${item.name}-${item.size}`}>
                        <div><strong>{item.name}</strong><span>{item.size || "Standard"} · Qty {item.quantity}</span></div>
                        <strong>₹{Number(item.price || 0) * Number(item.quantity || 0)}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="admin-details-section">
                  <div className="admin-details-section-title"><span>ORDER STATUS</span><strong>{selectedOrder.orderStatus || "New"}</strong></div>
                  <div className="admin-status-timeline">
                    {ORDER_STATUSES.filter((status) => status !== "Cancelled").map((status) => {
                      const history = createStatusHistory(selectedOrder);
                      const statusHistoryItem = [...history].reverse().find((entry) => entry.status === status);
                      const currentIndex = getStatusIndex(selectedOrder.orderStatus || "New");
                      const thisIndex = getStatusIndex(status);
                      const complete = currentIndex >= thisIndex && currentIndex >= 0;
                      const cancelled = selectedOrder.orderStatus === "Cancelled";
                      return (
                        <div className={`admin-status-step ${complete && !cancelled ? "is-complete" : ""} ${selectedOrder.orderStatus === status ? "is-current" : ""}`} key={status}>
                          <div className="admin-status-dot">{complete && !cancelled ? "✓" : ""}</div>
                          <div className="admin-status-step-content">
                            <strong>{status}</strong>
                            <span>
                              {statusHistoryItem?.at
                                ? new Date(statusHistoryItem.at).toLocaleString()
                                : thisIndex === 0
                                  ? new Date(selectedOrder.createdAt || Date.now()).toLocaleString()
                                  : "Waiting"}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                    {selectedOrder.orderStatus === "Cancelled" && (
                      <div className="admin-status-step is-cancelled">
                        <div className="admin-status-dot">×</div>
                        <div className="admin-status-step-content">
                          <strong>Cancelled</strong>
                          <span>
                            {createStatusHistory(selectedOrder).slice(-1)[0]?.at
                              ? new Date(createStatusHistory(selectedOrder).slice(-1)[0].at).toLocaleString()
                              : "—"}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="admin-details-section">
                  <span className="admin-details-section-label">ORDER NOTES</span>
                  <p className="admin-details-notes">{selectedOrder.customer?.notes || "No delivery notes."}</p>
                </div>

                <div className="admin-details-actions-row">
                  <a href={`tel:${selectedOrder.customer?.phone || ""}`} className="admin-contact-link"><PhoneCall size={16} />Call customer</a>
                  <button type="button" className="admin-dark-button" onClick={() => setSelectedOrderId(null)}>Done</button>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </main>
  );
}


/* =========================
   CUSTOMER ORDER TRACKING
========================= */
function CustomerOrderTracking() {
  const [orderIdInput, setOrderIdInput] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const normaliseOrderId = (rawValue) =>
    String(rawValue || "")
      .trim()
      .replace(/^ORDER\s*ID\s*:\s*/i, "")
      .replace(/\s+/g, "")
      .toUpperCase();

  const loadOrder = async () => {
    const value = normaliseOrderId(orderIdInput);
    setError("");
    setOrder(null);

    if (!value) {
      setError("Please enter your Order ID.");
      return;
    }

    setLoading(true);

    const { data, error: queryError } = await supabase
      .from("orders")
      .select("*")
      .eq("order_id", value)
      .maybeSingle();

    setLoading(false);

    if (queryError) {
      setError(queryError.message);
      return;
    }

    if (!data) {
      setError("Order not found. Please check the Order ID and try again.");
      return;
    }

    setOrder(dbRowToOrder(data));
  };

  useEffect(() => {
    if (!order?.id) return undefined;

    const channel = supabase
      .channel(`tracking-${order.id}`)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "orders", filter: `order_id=eq.${order.id}` },
        (payload) => {
          setOrder(dbRowToOrder(payload.new));
        }
      )
      .subscribe();

    const timer = window.setInterval(async () => {
      const { data } = await supabase
        .from("orders")
        .select("*")
        .eq("order_id", order.id)
        .maybeSingle();
      if (data) setOrder(dbRowToOrder(data));
    }, 3000);

    return () => {
      window.clearInterval(timer);
      supabase.removeChannel(channel);
    };
  }, [order?.id]);

  const statuses = ["New", "Confirmed", "Preparing", "Out for delivery", "Delivered"];
  const history = Array.isArray(order?.statusHistory) && order.statusHistory.length
    ? order.statusHistory
    : order ? [{ status: order.orderStatus || "New", at: order.createdAt }] : [];
  const currentStatus = order?.orderStatus || "New";
  const currentIndex = statuses.indexOf(currentStatus);
  const isCancelled = currentStatus === "Cancelled";

  return (
    <main className="tracking-page">
      <div className="tracking-shell">
        <div className="tracking-topbar">
          <button type="button" className="tracking-brand" onClick={() => { window.location.href = `${window.location.pathname}#home`; }}>
            <span className="tracking-brand-mark"><Sparkles size={15} /></span><span>VELVET SCOOP</span>
          </button>
          <button type="button" className="tracking-close" onClick={() => { window.location.href = `${window.location.pathname}#home`; }} aria-label="Back to home"><X size={19} /></button>
        </div>

        <section className="tracking-card">
          <span className="section-label">ORDER TRACKING</span>
          <h1>Where is your <em>sweet order?</em></h1>
          <p className="tracking-intro">Enter your Order ID to see the latest delivery status.</p>
          <p className="tracking-live-note">Status updates automatically when the shop changes your order.</p>

          <div className="tracking-search">
            <input value={orderIdInput} onChange={(event) => setOrderIdInput(event.target.value.toUpperCase())} onKeyDown={(event) => { if (event.key === "Enter") loadOrder(); }} placeholder="e.g. VS-20260829-7234" aria-label="Order ID" />
            <button type="button" onClick={loadOrder} className="primary-button">{loading ? "Checking..." : "Track order"}<ArrowRight size={17} /></button>
          </div>

          {error && <div className="tracking-error">{error}</div>}

          {order && (
            <motion.div className="tracking-result" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
              <div className="tracking-result-head"><div><span className="tracking-kicker">ORDER ID</span><strong>{order.id}</strong></div><div className="tracking-status-badge">{isCancelled ? "Cancelled" : currentStatus}</div></div>
              <div className="tracking-summary-grid"><div><span>Customer</span><strong>{order.customer?.name || "—"}</strong></div><div><span>Total</span><strong>₹{order.total}</strong></div><div><span>Payment</span><strong>{order.paymentStatus || order.paymentMethod || "—"}</strong></div></div>

              {!isCancelled ? (
                <div className="tracking-timeline">
                  {statuses.map((status, index) => {
                    const historyItem = [...history].reverse().find((entry) => entry.status === status);
                    const complete = currentIndex >= index;
                    const current = currentIndex === index;
                    return (
                      <div key={status} className={`tracking-step ${complete ? "complete" : ""} ${current ? "current" : ""}`}>
                        <div className="tracking-step-dot">{complete ? "✓" : index + 1}</div>
                        <div className="tracking-step-content"><strong>{status}</strong><span>{historyItem?.at ? new Date(historyItem.at).toLocaleString() : "Waiting for update"}</span></div>
                      </div>
                    );
                  })}
                </div>
              ) : <div className="tracking-cancelled">This order has been cancelled. Please contact the shop for assistance.</div>}

              <div className="tracking-items"><div className="tracking-items-title">ORDER SUMMARY</div>{order.items?.map((item, index) => <div className="tracking-item" key={`${item.name}-${item.size}-${index}`}><div><strong>{item.name}</strong><span>{item.size} × {item.quantity}</span></div><strong>₹{item.price * item.quantity}</strong></div>)}</div>
            </motion.div>
          )}
        </section>
      </div>
    </main>
  );
}


/* =========================
   APP
========================= */
function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("500 ml");
  const [productQuantity, setProductQuantity] = useState(1);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [customer, setCustomer] = useState({
    name: "",
    phone: "9000000010",
    address: "",
    pincode: "40305",
    notes: "",
  });
  const [checkoutError, setCheckoutError] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [upiCopied, setUpiCopied] = useState(false);
  const [upiPaymentMarked, setUpiPaymentMarked] = useState(false);

  if (window.location.hash === "#admin") {
    return <AdminDashboard />;
  }

  if (window.location.hash === "#track") {
    return <CustomerOrderTracking />;
  }

  /* =========================
     PRICE BY SIZE
  ========================= */
  const getSizePrice = (flavour, size) => {
    return flavour?.sizePrices?.[size] ?? flavour?.price ?? 0;
  };

  /* =========================
     ADD TO CART
  ========================= */
  const addToCart = (flavour, size = "500 ml", quantity = 1) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.name === flavour.name && item.size === size
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.name === flavour.name && item.size === size
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...flavour,
          size,
          price: getSizePrice(flavour, size),
          quantity,
        },
      ];
    });
  };

  const openProduct = (flavour) => {
    setSelectedProduct(flavour);
    setSelectedSize(flavour.sizes?.[1] || flavour.sizes?.[0] || "500 ml");
    setProductQuantity(1);
  };

  const closeProduct = () => {
    setSelectedProduct(null);
    setProductQuantity(1);
  };

  const addSelectedProductToCart = () => {
    if (!selectedProduct) return;

    addToCart(selectedProduct, selectedSize, productQuantity);
    closeProduct();
    setCartOpen(true);
  };

  /* =========================
     INCREASE QUANTITY
  ========================= */
  const increaseQuantity = (name, size) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.name === name && item.size === size
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  /* =========================
     DECREASE QUANTITY
  ========================= */
  const decreaseQuantity = (name, size) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.name === name && item.size === size
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  /* =========================
     REMOVE ITEM
  ========================= */
  const removeItem = (name, size) => {
    setCart((currentCart) =>
      currentCart.filter((item) => !(item.name === name && item.size === size))
    );
  };

  /* =========================
     CART COUNT
  ========================= */
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  /* =========================
     CART TOTAL
  ========================= */
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const openCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutError("");
    setOrderPlaced(false);
    setOrderId("");
    setUpiPaymentMarked(false);
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const closeCheckout = () => {
    setCheckoutOpen(false);
    setOrderPlaced(false);
    setCheckoutError("");
    setOrderId("");
    setUpiPaymentMarked(false);
  };

  const handleCustomerChange = (event) => {
    const { name, value } = event.target;
    setCustomer((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const generateOrderId = () => {
    const date = new Date();
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    const suffix = Math.floor(1000 + Math.random() * 9000);
    return `VS-${y}${m}${d}-${suffix}`;
  };

  const handlePlaceOrder = async (event) => {
    event.preventDefault();

    if (!customer.name.trim()) {
      setCheckoutError("Please enter your full name.");
      return;
    }
    if (!/^[0-9]{10}$/.test(customer.phone.replace(/\D/g, ""))) {
      setCheckoutError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!customer.address.trim()) {
      setCheckoutError("Please enter your delivery address.");
      return;
    }
    if (!customer.pincode.trim()) {
      setCheckoutError("Please enter your pincode.");
      return;
    }

    setCheckoutError("");
    const newOrderId = generateOrderId();
    const createdAt = new Date().toISOString();
    const statusHistory = [{ status: "New", at: createdAt }];

    const order = {
      order_id: newOrderId,
      created_at: createdAt,
      customer_name: customer.name.trim(),
      customer_phone: customer.phone.replace(/\D/g, ""),
      delivery_address: customer.address.trim(),
      pincode: customer.pincode.trim(),
      order_notes: customer.notes.trim() || null,
      items: cart.map((item) => ({ name: item.name, size: item.size, quantity: item.quantity, price: item.price })),
      total: cartTotal,
      payment_method: paymentMethod === "upi" ? "UPI" : "Cash on Delivery",
      payment_status: paymentMethod === "upi" ? (upiPaymentMarked ? "Unverified" : "Pending") : "Pay on Delivery",
      order_status: "New",
      status_history: statusHistory,
    };

    const { error: insertError } = await supabase.from("orders").insert(order);

    if (insertError) {
      setCheckoutError(`Order could not be saved: ${insertError.message}`);
      return;
    }

    setOrderId(newOrderId);
    setOrderPlaced(true);
  };

  const buildWhatsAppMessage = () => {
    const lines = [
      "🍦 VELVET SCOOP ORDER",
      `Order ID: ${orderId || "Pending"}`,
      "",
      `Customer: ${customer.name.trim()}`,
      `Mobile: ${customer.phone.replace(/\D/g, "")}`,
      `Address: ${customer.address.trim()}`,
      `Pincode: ${customer.pincode.trim()}`,
      `Payment Method: ${paymentMethod === "upi" ? "UPI / Online Payment" : "Cash on Delivery"}`,
      `Payment Status: ${paymentMethod === "upi" ? (upiPaymentMarked ? "Payment marked by customer (unverified)" : "Pending") : "Pay on Delivery"}`,
      "",
      "ORDER ITEMS:",
      ...cart.map(
        (item) =>
          `• ${item.name} — ${item.size} × ${item.quantity} = ₹${item.price * item.quantity}`
      ),
      "",
      `TOTAL: ₹${cartTotal}`,
    ];

    if (customer.notes.trim()) {
      lines.push(`Notes: ${customer.notes.trim()}`);
    }

    return lines.join("\n");
  };

  const openWhatsApp = (number) => {
    if (!number) {
      setCheckoutError("Please add the second WhatsApp number in App.jsx first.");
      return;
    }

    const url = `https://wa.me/${number}?text=${encodeURIComponent(
      buildWhatsAppMessage()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const onlinePaymentUrl = `upi://pay?pa=${encodeURIComponent(
    UPI_ID
  )}&pn=${encodeURIComponent("Velvet Scoop")}&am=${cartTotal.toFixed(2)}&cu=INR`;

  const upiQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=12&data=${encodeURIComponent(onlinePaymentUrl)}`;

  const openUpiApp = () => {
    const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (!mobile) {
      setCheckoutError("On a computer, scan the UPI QR code with your phone. The UPI app button is for mobile devices.");
      return;
    }

    window.location.href = onlinePaymentUrl;
  };

  const markUpiPaymentDone = () => {
    setUpiPaymentMarked(true);
    setCheckoutError("");
  };

  const copyUpiId = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setUpiCopied(true);
      setTimeout(() => setUpiCopied(false), 1800);
    } catch {
      setCheckoutError(`Copy the UPI ID manually: ${UPI_ID}`);
    }
  };

  return (
    <main className="app">

      {/* =========================
          NAVBAR
      ========================= */}
      <nav className="navbar">

        <div className="brand">
          <div className="brand-mark">
            <Sparkles size={16} />
          </div>

          <span>VELVET SCOOP</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#flavours">Flavours</a>
          <a href="#story">Our Story</a>
        </div>

        {/* CART BUTTON */}
        <button
          className="cart-button"
          onClick={() => setCartOpen(true)}
          aria-label="Open shopping cart"
        >
          <ShoppingBag size={19} />

          <span>Cart</span>

          <b>{cartCount}</b>
        </button>

        <button
          className={`mobile-menu ${mobileMenuOpen ? "is-open" : ""}`}
          onClick={() => setMobileMenuOpen((value) => !value)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="mobile-nav-panel"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
            >
              <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
              <a href="#flavours" onClick={() => setMobileMenuOpen(false)}>Flavours</a>
              <a href="#story" onClick={() => setMobileMenuOpen(false)}>Our Story</a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCartOpen(true);
                }}
              >
                Open Cart
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </nav>


      {/* =========================
          HERO
      ========================= */}
      <section className="hero" id="home">

        <div className="hero-content">

          <motion.div
            className="eyebrow"
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
            }}
          >
            <Sparkles size={15} />

            HANDCRAFTED • PREMIUM • HAPPY
          </motion.div>


          <motion.h1
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 0.15,
            }}
          >
            Happiness
            <br />
            <em>served cold.</em>
          </motion.h1>


          <motion.p
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.3,
            }}
          >
            Small-batch ice cream made with beautiful ingredients,
            unforgettable flavours and a little bit of magic.
          </motion.p>


          <motion.div
            className="hero-actions"
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.45,
            }}
          >

            <a
              href="#flavours"
              className="primary-button"
            >
              Explore flavours

              <ArrowRight size={18} />
            </a>


            <a
              href="#story"
              className="secondary-button"
            >
              Our story
            </a>

          </motion.div>

        </div>


        <div className="hero-visual">

          <div className="glow" />


          <motion.div
            className="floating-word word-one"
            animate={{
              y: [0, -12, 0],
              rotate: [-5, -2, -5],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            creamy
          </motion.div>


          <motion.div
            className="floating-word word-two"
            animate={{
              y: [0, 15, 0],
              rotate: [5, 2, 5],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
            }}
          >
            dreamy
          </motion.div>


          <IceCream />

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

        </div>


        <div className="scroll-indicator">

          <span>
            SCROLL TO DISCOVER
          </span>

          <div />

        </div>

      </section>


      {/* =========================
          MARQUEE
      ========================= */}
      <section className="marquee">

        <div className="marquee-track">

          <span>REAL INGREDIENTS</span>
          <i>✦</i>

          <span>BIG FLAVOUR</span>
          <i>✦</i>

          <span>MADE WITH LOVE</span>
          <i>✦</i>

          <span>REAL INGREDIENTS</span>
          <i>✦</i>

          <span>BIG FLAVOUR</span>
          <i>✦</i>

          <span>MADE WITH LOVE</span>

        </div>

      </section>


      {/* =========================
          FLAVOURS
      ========================= */}
      <section
        className="flavours-section"
        id="flavours"
      >

        <div className="section-heading">

          <div>

            <span className="section-label">
              01 / THE COLLECTION
            </span>

            <h2>
              Pick your
              <br />
              <em>favourite.</em>
            </h2>

          </div>


          <p>
            From deep chocolate to bright mango, every scoop is made to
            turn an ordinary moment into something special.
          </p>

        </div>


        <div className="flavour-grid">

          {flavours.map((flavour, index) => (

            <motion.article
              className={`flavour-card ${flavour.className}`}
              key={flavour.name}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
              }}
              whileHover={{
                y: -10,
              }}
              onClick={() => openProduct(flavour)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openProduct(flavour);
                }
              }}
            >

              <div className="mini-product">
                <img
                  className="flavour-image"
                  src={flavour.image}
                  alt={flavour.name}
                  loading="lazy"
                />
              </div>


              <div className="card-info">

                <span>
                  PREMIUM SCOOP
                </span>


                <h3>
                  {flavour.name}
                </h3>


                <p>
                  {flavour.description}
                </p>


                <div className="card-bottom">

                  <strong>
                    ₹{flavour.price}
                  </strong>


                  {/* ADD TO CART */}
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      addToCart(flavour);
                    }}
                    aria-label={`Add ${flavour.name} to cart`}
                    title="Add to cart"
                  >
                    <ShoppingBag size={17} />
                  </button>

                </div>

              </div>

            </motion.article>

          ))}

        </div>

      </section>


      {/* =========================
          STORY
      ========================= */}
      <section
        className="story-section"
        id="story"
      >

        <div className="story-image">

          <div className="story-circle">

            <span>
              EST.
            </span>

            <strong>
              2026
            </strong>

          </div>


          <div className="story-ice">
            <IceCream small />
          </div>

        </div>


        <div className="story-content">

          <span className="section-label">
            02 / OUR STORY
          </span>


          <h2>
            Made slowly.
            <br />
            <em>Loved instantly.</em>
          </h2>


          <p>
            We believe great ice cream doesn't need complicated
            ingredients. Just fresh milk, real fruit, beautiful
            chocolate and enough time to get every little detail right.
          </p>


          <p>
            Every flavour starts in our kitchen and ends with one
            simple goal — making your day a little sweeter.
          </p>


          <button className="text-button">
            Discover our story
            <ArrowRight size={18} />
          </button>

        </div>

      </section>


      {/* =========================
          CTA
      ========================= */}
      <section className="cta-section">

        <div className="cta-stars">
          ✦
        </div>


        <span>
          YOUR NEXT SCOOP IS WAITING
        </span>


        <h2>
          What are you
          <br />
          <em>craving?</em>
        </h2>


        <a
          href="#flavours"
          className="primary-button"
        >
          Find your flavour
          <ArrowRight size={18} />
        </a>

      </section>


      {/* =========================
          FOOTER
      ========================= */}
      <footer className="footer">

        <div className="footer-brand">

          <div className="brand">

            <div className="brand-mark">
              <Sparkles size={16} />
            </div>

            <span>
              VELVET SCOOP
            </span>

          </div>


          <p>
            Good mood. Great scoop.
          </p>

        </div>


        {/* INSTAGRAM + ONE CONTACT ICON */}
        <div className="footer-contact-icons">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            title="Instagram"
          >
            <InstagramIcon size={20} />
          </a>

          <button
            type="button"
            className="footer-contact-button"
            onClick={() => setContactOpen((value) => !value)}
            aria-label="Open WhatsApp and call options"
            title="Contact shop"
          >
            <PhoneCall size={20} />
          </button>
        </div>


        <button
          type="button"
          className="footer-track-link"
          onClick={() => {
            window.location.hash = "#track";
          }}
        >
          Track order
        </button>


        <div className="copyright">

          <span>
            © 2026 Velvet Scoop
          </span>

        </div>

      </footer>


      {/* =================================================
          CONTACT PICKER
      ================================================= */}
      <AnimatePresence>
        {contactOpen && (
          <>
            <motion.div
              className="contact-picker-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setContactOpen(false)}
            />

            <motion.div
              className="contact-picker"
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ type: "spring", damping: 24, stiffness: 300 }}
              role="dialog"
              aria-label="Shop contact options"
            >
              <div className="contact-picker-header">
                <div>
                  <span className="contact-picker-kicker">CONTACT SHOP</span>
                  <h3>How would you like to connect?</h3>
                </div>

                <button
                  type="button"
                  className="contact-picker-close"
                  onClick={() => setContactOpen(false)}
                  aria-label="Close contact options"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="contact-picker-section">
                <span className="contact-picker-label">WHATSAPP</span>

                <div className="contact-picker-list">
                  {WHATSAPP_NUMBERS.map((number, index) => (
                    <a
                      key={`picker-wa-${index}`}
                      className="contact-picker-option whatsapp-option"
                      href={`https://wa.me/${number}`}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setContactOpen(false)}
                    >
                      <WhatsAppIcon size={19} />
                      <span>WhatsApp {index + 1}<small>{number.replace(/^91/, "")}</small></span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="contact-picker-section">
                <span className="contact-picker-label">CALL</span>

                <div className="contact-picker-list">
                  {SHOP_CONTACTS.map((contact, index) => (
                    <a
                      key={`picker-call-${index}`}
                      className="contact-picker-option call-option"
                      href={`tel:${contact.phone}`}
                      onClick={() => setContactOpen(false)}
                    >
                      <PhoneIcon size={18} />
                      <span>Call Shop {index + 1}<small>{contact.phone}</small></span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* =================================================
          PRODUCT DETAILS MODAL
      ================================================= */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="product-modal-root">
            <motion.div
              className="product-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeProduct}
            />

            <div className="product-modal-positioner">
              <motion.section
                className="product-modal"
                initial={{ opacity: 0, scale: 0.97, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 18 }}
                transition={{ type: "spring", damping: 28, stiffness: 260 }}
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedProduct.name} product details`}
              >
                <button
                  type="button"
                  className="product-modal-close"
                  onClick={closeProduct}
                  aria-label="Close product details"
                >
                  <X size={20} />
                </button>

                <div className="product-modal-grid">
                  <div className="product-modal-image-wrap">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="product-modal-image"
                    />
                  </div>

                  <div className="product-modal-content">
                    <span className="product-kicker">PREMIUM SCOOP</span>

                    <h2 className="product-modal-title">
                      {selectedProduct.name}
                    </h2>

                    <p className="product-modal-description">
                      {selectedProduct.description}
                    </p>

                    <div className="product-detail-block">
                      <strong>INGREDIENTS</strong>
                      <p>{selectedProduct.ingredients}</p>
                    </div>

                    <div className="product-detail-block">
                      <strong>CHOOSE SIZE</strong>
                      <div className="product-size-options">
                        {selectedProduct.sizes.map((size) => {
                          const active = selectedSize === size;

                          return (
                            <button
                              key={size}
                              type="button"
                              className={`product-size-button ${active ? "active" : ""}`}
                              onClick={() => setSelectedSize(size)}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="product-buy-row">
                      <div className="product-price-box">
                        <span>PRICE</span>
                        <strong>
                          ₹{getSizePrice(selectedProduct, selectedSize) * productQuantity}
                        </strong>
                      </div>

                      <div className="product-quantity">
                        <button
                          type="button"
                          onClick={() =>
                            setProductQuantity((value) => Math.max(1, value - 1))
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus size={16} />
                        </button>

                        <strong>{productQuantity}</strong>

                        <button
                          type="button"
                          onClick={() =>
                            setProductQuantity((value) => value + 1)
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="product-add-button"
                      onClick={addSelectedProductToCart}
                    >
                      <ShoppingBag size={18} />
                      Add to cart
                    </button>
                  </div>
                </div>
              </motion.section>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* =================================================
          CART OVERLAY
      ================================================= */}
      <AnimatePresence>

        {cartOpen && (

          <>

            {/* DARK BACKGROUND */}
            <motion.div
              className="cart-overlay"
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() => setCartOpen(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0, 0, 0, 0.35)",
                zIndex: 999,
              }}
            />


            {/* CART PANEL */}
            <motion.aside
              initial={{
                x: "100%",
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: "100%",
              }}
              transition={{
                type: "spring",
                damping: 28,
                stiffness: 260,
              }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                width: "min(430px, 92vw)",
                height: "100vh",
                background: "#f8f0e7",
                zIndex: 1000,
                display: "flex",
                flexDirection: "column",
                boxShadow: "-10px 0 40px rgba(0,0,0,0.12)",
              }}
            >

              {/* CART HEADER */}
              <div
                style={{
                  padding: "28px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid rgba(38, 22, 18, 0.12)",
                }}
              >

                <div>

                  <span
                    style={{
                      fontSize: "11px",
                      letterSpacing: "2px",
                      fontWeight: 700,
                    }}
                  >
                    YOUR CART
                  </span>

                  <h2
                    style={{
                      margin: "6px 0 0",
                      fontFamily: "inherit",
                    }}
                  >
                    Your scoops.
                  </h2>

                </div>


                <button
                  onClick={() => setCartOpen(false)}
                  aria-label="Close cart"
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "50%",
                    border: "1px solid rgba(38, 22, 18, 0.2)",
                    background: "transparent",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <X size={20} />
                </button>

              </div>


              {/* CART ITEMS */}
              <div
                style={{
                  flex: 1,
                  overflowY: "auto",
                  padding: "24px",
                }}
              >

                {cart.length === 0 ? (

                  <div
                    style={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      padding: "30px",
                    }}
                  >

                    <ShoppingBag size={42} />

                    <h3
                      style={{
                        marginTop: "20px",
                        marginBottom: "8px",
                      }}
                    >
                      Your cart is empty
                    </h3>

                    <p
                      style={{
                        opacity: 0.7,
                        lineHeight: 1.6,
                      }}
                    >
                      Add your favourite flavour and
                      start your sweet order.
                    </p>

                    <button
                      onClick={() => {
                        setCartOpen(false);

                        setTimeout(() => {
                          document
                            .getElementById("flavours")
                            ?.scrollIntoView({
                              behavior: "smooth",
                            });
                        }, 200);
                      }}
                      style={{
                        marginTop: "20px",
                        padding: "13px 22px",
                        borderRadius: "30px",
                        border: "none",
                        background: "#261613",
                        color: "#fff",
                        cursor: "pointer",
                        fontWeight: 700,
                      }}
                    >
                      Explore flavours
                    </button>

                  </div>

                ) : (

                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "18px",
                    }}
                  >

                    {cart.map((item) => (

                      <div
                        key={item.name}
                        style={{
                          padding: "18px",
                          background: "#fff8f0",
                          borderRadius: "18px",
                          border: "1px solid rgba(38, 22, 18, 0.08)",
                        }}
                      >

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: "12px",
                          }}
                        >

                          <div>

                            <h3
                              style={{
                                margin: 0,
                                fontSize: "17px",
                              }}
                            >
                              {item.name}
                            </h3>

                            <p
                              style={{
                                margin: "5px 0 0",
                                opacity: 0.65,
                                fontSize: "13px",
                              }}
                            >
                              {item.size || "500 ml"} · ₹{item.price} each
                            </p>

                          </div>


                          <strong>
                            ₹{item.price * item.quantity}
                          </strong>

                        </div>


                        {/* QUANTITY */}
                        <div
                          style={{
                            marginTop: "16px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >

                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "10px",
                            }}
                          >

                            <button
                              onClick={() =>
                                decreaseQuantity(item.name, item.size)
                              }
                              style={{
                                width: "32px",
                                height: "32px",
                                borderRadius: "50%",
                                border: "1px solid rgba(38,22,18,0.2)",
                                background: "transparent",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <Minus size={15} />
                            </button>


                            <strong>
                              {item.quantity}
                            </strong>


                            <button
                              onClick={() =>
                                increaseQuantity(item.name, item.size)
                              }
                              style={{
                                width: "32px",
                                height: "32px",
                                borderRadius: "50%",
                                border: "1px solid rgba(38,22,18,0.2)",
                                background: "transparent",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <Plus size={15} />
                            </button>

                          </div>


                          <button
                            onClick={() =>
                              removeItem(item.name, item.size)
                            }
                            style={{
                              border: "none",
                              background: "transparent",
                              cursor: "pointer",
                              fontSize: "12px",
                              textDecoration: "underline",
                              opacity: 0.7,
                            }}
                          >
                            Remove
                          </button>

                        </div>

                      </div>

                    ))}

                  </div>

                )}

              </div>


              {/* CART FOOTER */}
              {cart.length > 0 && (

                <div
                  style={{
                    padding: "24px",
                    borderTop: "1px solid rgba(38, 22, 18, 0.12)",
                    background: "#f3e6d8",
                  }}
                >

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "18px",
                    }}
                  >

                    <span>
                      Total
                    </span>

                    <strong
                      style={{
                        fontSize: "22px",
                      }}
                    >
                      ₹{cartTotal}
                    </strong>

                  </div>


                  <button
                    onClick={openCheckout}
                    style={{
                      width: "100%",
                      padding: "16px",
                      borderRadius: "30px",
                      border: "none",
                      background: "#261613",
                      color: "#fff",
                      cursor: "pointer",
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                    }}
                  >
                    Checkout
                    <ArrowRight size={18} />
                  </button>

                </div>

              )}

            </motion.aside>

          </>

        )}

      </AnimatePresence>

      {/* =================================================
          CHECKOUT PAGE
      ================================================= */}
      <AnimatePresence>
        {checkoutOpen && (
          <motion.div
            className="checkout-page-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 1200,
              overflowY: "auto",
              background: "#f8f2e9",
            }}
          >
            <div className="checkout-shell">
              <div
                style={{
                  maxWidth: "1180px",
                  margin: "0 auto",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "20px",
                  marginBottom: "28px",
                }}
              >
                <div className="brand">
                  <div className="brand-mark">
                    <Sparkles size={16} />
                  </div>
                  <span>VELVET SCOOP</span>
                </div>

                <button
                  type="button"
                  onClick={closeCheckout}
                  aria-label="Close checkout"
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    border: "1px solid rgba(38,23,20,.18)",
                    background: "#fff8f0",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <X size={20} />
                </button>
              </div>

              {!orderPlaced ? (
                <div
                  style={{
                    maxWidth: "1180px",
                    margin: "0 auto",
                    display: "grid",
                    gridTemplateColumns: "minmax(0, 1.1fr) minmax(320px, .75fr)",
                    gap: "28px",
                    alignItems: "start",
                  }}
                  className="checkout-layout"
                >
                  <section className="checkout-form-card">
                    <span
                      style={{
                        fontSize: "10px",
                        letterSpacing: ".18em",
                        fontWeight: 700,
                      }}
                    >
                      CHECKOUT
                    </span>

                    <h1
                      style={{
                        margin: "12px 0 10px",
                        fontFamily: '"Playfair Display", serif',
                        fontSize: "clamp(44px, 6vw, 76px)",
                        lineHeight: ".9",
                        letterSpacing: "-.05em",
                      }}
                    >
                      Almost there.
                    </h1>

                    <p
                      style={{
                        margin: 0,
                        color: "#776660",
                        lineHeight: 1.7,
                        fontSize: "14px",
                      }}
                    >
                      Enter your details and we&apos;ll prepare your sweet order.
                    </p>

                    <form
                      onSubmit={handlePlaceOrder}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "16px",
                        marginTop: "28px",
                      }}
                    >
                      <label style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                        <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".08em" }}>
                          FULL NAME
                        </span>
                        <input
                          type="text"
                          name="name"
                          value={customer.name}
                          onChange={handleCustomerChange}
                          placeholder="Your full name"
                          style={checkoutInputStyle}
                        />
                      </label>

                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: "16px",
                        }}
                      >
                        <label style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                          <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".08em" }}>
                            MOBILE
                          </span>
                          <input
                            type="tel"
                            name="phone"
                            value={customer.phone}
                            onChange={handleCustomerChange}
                            placeholder="10-digit mobile number"
                            style={checkoutInputStyle}
                          />
                        </label>

                      </div>

                      <label style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                        <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".08em" }}>
                          DELIVERY ADDRESS
                        </span>
                        <textarea
                          name="address"
                          value={customer.address}
                          onChange={handleCustomerChange}
                          placeholder="House / flat, street, area, city"
                          rows={4}
                          style={{ ...checkoutInputStyle, resize: "vertical" }}
                        />
                      </label>

                      <label style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                        <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".08em" }}>
                          PINCODE
                        </span>
                        <input
                          type="text"
                          name="pincode"
                          value={customer.pincode}
                          onChange={handleCustomerChange}
                          placeholder="Pincode"
                          style={checkoutInputStyle}
                        />
                      </label>

                      <label style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                        <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".08em" }}>
                          ORDER NOTES (OPTIONAL)
                        </span>
                        <textarea
                          name="notes"
                          value={customer.notes}
                          onChange={handleCustomerChange}
                          placeholder="Any delivery instructions?"
                          rows={3}
                          style={{ ...checkoutInputStyle, resize: "vertical" }}
                        />
                      </label>

                      <div className="checkout-payment-box">
                        <span className="checkout-field-label">PAYMENT METHOD</span>

                        <label className="payment-option">
                          <input type="radio" name="paymentMethod" value="cod" checked={paymentMethod === "cod"} onChange={() => { setPaymentMethod("cod"); setUpiPaymentMarked(false); }} />
                          <span>Cash on Delivery</span>
                        </label>

                        <label className="payment-option">
                          <input type="radio" name="paymentMethod" value="upi" checked={paymentMethod === "upi"} onChange={() => { setPaymentMethod("upi"); setUpiPaymentMarked(false); }} />
                          <span>UPI / Online Payment</span>
                        </label>

                        {paymentMethod === "upi" && (
                          <div className="upi-payment-panel">
                            <div className="upi-payment-grid">
                              <div className="upi-qr-wrap">
                                <img
                                  src={upiQrUrl}
                                  alt="UPI payment QR code"
                                  className="upi-qr"
                                />
                                <span className="upi-qr-caption">Scan to pay ₹{cartTotal}</span>
                              </div>

                              <div className="upi-payment-details">
                                <div className="upi-payment-top">
                                  <div>
                                    <span className="upi-small-label">UPI ID</span>
                                    <strong>{UPI_ID}</strong>
                                  </div>
                                  <button type="button" className="upi-copy-button" onClick={copyUpiId} aria-label="Copy UPI ID">
                                    {upiCopied ? <Check size={16} /> : <Copy size={16} />}
                                    <span>{upiCopied ? "Copied" : "Copy"}</span>
                                  </button>
                                </div>

                                <p className="upi-payment-note">
                                  Scan the QR with any UPI app or use the mobile button below.
                                  After completing payment, tap <strong>I&apos;ve paid</strong>.
                                </p>

                                <div className="upi-payment-actions">
                                  <button type="button" className="online-payment-button" onClick={openUpiApp}>
                                    Open UPI App
                                    <ArrowRight size={17} />
                                  </button>

                                  <button
                                    type="button"
                                    className={`upi-paid-button ${upiPaymentMarked ? "is-done" : ""}`}
                                    onClick={markUpiPaymentDone}
                                  >
                                    {upiPaymentMarked ? <Check size={17} /> : null}
                                    {upiPaymentMarked ? "Payment marked" : "I've paid"}
                                  </button>
                                </div>

                                <span className="upi-verification-note">Payment status is recorded as unverified until the shop confirms the payment.</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="shop-contact-box">
                        <span className="checkout-field-label">SHOP CONTACTS</span>
                        <div className="shop-contact-grid">
                          {SHOP_CONTACTS.map((contact, index) => (
                            <div className="shop-contact-item" key={`${contact.label}-${index}`}>
                              <div>
                                <span>{contact.label}</span>
                                <strong>{contact.phone || "Add number"}</strong>
                              </div>
                              {contact.phone && (
                                <a href={`tel:${contact.phone}`} aria-label={`Call ${contact.label}`}>
                                  <PhoneIcon size={18} />
                                </a>
                              )}
                            </div>
                          ))}
                        </div>

                        <div className="whatsapp-actions">
                          <button type="button" onClick={() => openWhatsApp(WHATSAPP_NUMBERS[0])}>
                            WhatsApp 1
                          </button>
                          <button type="button" onClick={() => openWhatsApp(WHATSAPP_NUMBERS[1])}>
                            WhatsApp 2
                          </button>
                        </div>
                      </div>

                      {checkoutError && (
                        <div
                          role="alert"
                          style={{
                            padding: "12px 14px",
                            borderRadius: "12px",
                            background: "#f8dddd",
                            color: "#7b2e2e",
                            fontSize: "13px",
                          }}
                        >
                          {checkoutError}
                        </div>
                      )}

                      <button
                        type="submit"
                        className="primary-button"
                        style={{
                          border: 0,
                          width: "100%",
                          marginTop: "4px",
                        }}
                      >
                        Place order
                        <ArrowRight size={18} />
                      </button>
                    </form>
                  </section>

                  <aside className="checkout-summary">
                    <span
                      style={{
                        fontSize: "10px",
                        letterSpacing: ".18em",
                        fontWeight: 700,
                      }}
                    >
                      ORDER SUMMARY
                    </span>

                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "14px",
                        marginTop: "20px",
                      }}
                    >
                      {cart.map((item) => (
                        <div
                          key={`${item.name}-${item.size}`}
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr auto",
                            gap: "12px",
                            paddingBottom: "14px",
                            borderBottom: "1px solid rgba(38,23,20,.12)",
                          }}
                        >
                          <div>
                            <strong style={{ fontSize: "14px" }}>
                              {item.name}
                            </strong>
                            <p
                              style={{
                                margin: "5px 0 0",
                                fontSize: "12px",
                                color: "#776660",
                              }}
                            >
                              {item.size} × {item.quantity}
                            </p>
                          </div>

                          <strong>
                            ₹{item.price * item.quantity}
                          </strong>
                        </div>
                      ))}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: "22px",
                        paddingTop: "18px",
                        borderTop: "1px solid rgba(38,23,20,.16)",
                      }}
                    >
                      <span style={{ fontSize: "14px" }}>Total</span>
                      <strong
                        style={{
                          fontFamily: '"Playfair Display", serif',
                          fontSize: "30px",
                        }}
                      >
                        ₹{cartTotal}
                      </strong>
                    </div>

                    <div
                      style={{
                        marginTop: "20px",
                        padding: "14px 16px",
                        borderRadius: "14px",
                        background: "rgba(255,255,255,.55)",
                        color: "#6e5c56",
                        fontSize: "12px",
                        lineHeight: 1.6,
                      }}
                    >
                      Your order can be sent directly to the shop on WhatsApp, or paid online with UPI.
                    </div>
                  </aside>
                </div>
              ) : (
                <div
                  style={{
                    maxWidth: "760px",
                    minHeight: "70vh",
                    margin: "0 auto",
                    display: "grid",
                    placeItems: "center",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      background: "#fffaf4",
                      borderRadius: "30px",
                      padding: "50px 30px",
                      border: "1px solid rgba(38,23,20,.08)",
                    }}
                  >
                    <div
                      style={{
                        width: "70px",
                        height: "70px",
                        margin: "0 auto 22px",
                        borderRadius: "50%",
                        background: "#261714",
                        color: "#fff",
                        display: "grid",
                        placeItems: "center",
                        fontSize: "28px",
                      }}
                    >
                      ✓
                    </div>

                    <span
                      style={{
                        fontSize: "10px",
                        letterSpacing: ".18em",
                        fontWeight: 700,
                      }}
                    >
                      ORDER RECEIVED
                    </span>

                    <div className="order-confirmation-meta">
                      <div>
                        <span>ORDER ID</span>
                        <strong>{orderId}</strong>
                      </div>
                      <div>
                        <span>PAYMENT STATUS</span>
                        <strong>{paymentMethod === "upi" ? (upiPaymentMarked ? "Payment marked (unverified)" : "Payment Pending") : "Pay on Delivery"}</strong>
                      </div>
                    </div>

                    <h1
                      style={{
                        margin: "14px 0 12px",
                        fontFamily: '"Playfair Display", serif',
                        fontSize: "clamp(46px, 7vw, 78px)",
                        lineHeight: ".9",
                        letterSpacing: "-.05em",
                      }}
                    >
                      Sweet choice.
                    </h1>

                    <p
                      style={{
                        maxWidth: "520px",
                        margin: "0 auto",
                        color: "#776660",
                        lineHeight: 1.8,
                      }}
                    >
                      Thanks, {customer.name || "there"}! Your order is ready. Send it to the shop on WhatsApp.
                    </p>

                    <div
                      style={{
                        margin: "25px auto 0",
                        maxWidth: "360px",
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "16px 18px",
                        borderRadius: "14px",
                        background: "#f0dfce",
                      }}
                    >
                      <span>Total</span>
                      <strong>₹{cartTotal}</strong>
                    </div>

                    <div className="confirmation-actions">
                      <button type="button" className="whatsapp-confirm-button" onClick={() => openWhatsApp(WHATSAPP_NUMBERS[0])}>
                        Send on WhatsApp 1
                        <ArrowRight size={17} />
                      </button>
                      <button type="button" className="whatsapp-confirm-button secondary" onClick={() => openWhatsApp(WHATSAPP_NUMBERS[1])}>
                        Send on WhatsApp 2
                        <ArrowRight size={17} />
                      </button>
                    </div>

                    <button
                      type="button"
                      className="tracking-confirm-button"
                      onClick={() => {
                        setCheckoutOpen(false);
                        setOrderPlaced(false);
                        window.location.hash = "#track";
                      }}
                    >
                      Track this order
                      <ArrowRight size={17} />
                    </button>

                    <button
                      type="button"
                      className="primary-button"
                      onClick={() => {
                        setCart([]);
                        closeCheckout();
                        window.location.hash = "#home";
                      }}
                      style={{
                        border: 0,
                        marginTop: "24px",
                      }}
                    >
                      Back to home
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

const checkoutInputStyle = {
  width: "100%",
  border: "1px solid rgba(38,23,20,.16)",
  background: "#fffdf9",
  borderRadius: "13px",
  padding: "13px 14px",
  color: "#261714",
  outline: "none",
};

export default App;
