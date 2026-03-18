import { useState, useEffect, useRef } from "react";

// ============================================================
// TRANSLATIONS
// ============================================================
const T = {
  en: {
    appName:"WashNear", tagline:"Laundry at your doorstep",
    login:"Login", register:"Register", email:"Email ID", password:"Password",
    name:"Full Name", address:"Address", pincode:"Pincode", contact:"Contact No",
    lat:"Latitude", lng:"Longitude", shopPhoto:"Shop/Owner Photo URL",
    customer:"Customer", partner:"Laundry Partner", admin:"Admin", delivery:"Delivery Person",
    dashboard:"Dashboard", orders:"My Orders", newOrder:"Place Order",
    nearby:"Nearby Laundries", tracking:"Track Order", logout:"Logout",
    services:"Services", wash:"Wash", iron:"Iron Press", colour:"Colouring", dry:"Dry Cleaning",
    pickup:"Pickup from my address", items:"No. of Items",
    deliveryCharge:"Delivery Charge", pickupCharge:"Pickup Charge",
    totalAmount:"Total Amount", placeOrder:"Place Order (Cash on Delivery)",
    pending:"Pending", completed:"Completed", inProgress:"In Progress",
    orderPlaced:"Order Placed", pickedUp:"Picked Up", atLaundry:"At Laundry",
    readyForDelivery:"Ready for Delivery", outForDelivery:"Out for Delivery", delivered:"Delivered",
    distance:"Distance", within2km:"Within 2 KM", noNearby:"No laundries found within 2 KM",
    adminFee:"Admin Fee (5%)", deliveryTime:"Delivery: 48 hrs",
    getLocation:"Get My Location", locationFetched:"Location fetched!",
    welcomeBack:"Welcome back", searchLaundry:"Search nearby laundry...",
    hero1:"Fresh clothes", hero2:"in 48 hours", hero3:"Nearest laundry at your service",
    selectService:"Select Services", perItem:"per item",
    invoice:"Invoice", downloadInvoice:"Download Invoice",
    fifoQueue:"FIFO Task Queue", dueIn:"Due in", hours:"hrs", overdue:"OVERDUE",
    challan:"COD Challan", submitChallan:"Submit Challan", pendingCOD:"Pending COD",
    deliveryComplete:"Delivery Complete", deliveryIncomplete:"Incomplete Deliveries",
    todayCOD:"Today's COD Collection", challanHistory:"Challan History",
    addPartner:"Add Laundry Partner", regSuccess:"Registration Successful!",
    gsSheet:"Google Sheet Sync", synced:"Synced", syncNow:"Sync Now",
    reminder:"Reminder", sendReminder:"Send Reminder", reminderSent:"Reminder Sent!",
  },
  hi: {
    appName:"वॉशनियर", tagline:"आपके दरवाज़े पर लॉन्ड्री",
    login:"लॉगिन", register:"रजिस्टर", email:"ईमेल आईडी", password:"पासवर्ड",
    name:"पूरा नाम", address:"पता", pincode:"पिनकोड", contact:"संपर्क नंबर",
    lat:"अक्षांश", lng:"देशांतर", shopPhoto:"दुकान/मालिक फोटो URL",
    customer:"ग्राहक", partner:"लॉन्ड्री पार्टनर", admin:"एडमिन", delivery:"डिलीवरी पर्सन",
    dashboard:"डैशबोर्ड", orders:"मेरे ऑर्डर", newOrder:"ऑर्डर दें",
    nearby:"नज़दीकी लॉन्ड्री", tracking:"ऑर्डर ट्रैक", logout:"लॉगआउट",
    services:"सेवाएं", wash:"धुलाई", iron:"इस्त्री", colour:"रंगाई", dry:"ड्राई क्लीनिंग",
    pickup:"मेरे पते से पिकअप", items:"वस्तुओं की संख्या",
    deliveryCharge:"डिलीवरी शुल्क", pickupCharge:"पिकअप शुल्क",
    totalAmount:"कुल राशि", placeOrder:"ऑर्डर दें (कैश ऑन डिलीवरी)",
    pending:"लंबित", completed:"पूर्ण", inProgress:"प्रगति में",
    orderPlaced:"ऑर्डर हुआ", pickedUp:"पिकअप हुआ", atLaundry:"लॉन्ड्री में",
    readyForDelivery:"डिलीवरी के लिए तैयार", outForDelivery:"डिलीवरी पर", delivered:"डिलीवर हुआ",
    distance:"दूरी", within2km:"2 KM के भीतर", noNearby:"2 KM में कोई लॉन्ड्री नहीं",
    adminFee:"एडमिन शुल्क (5%)", deliveryTime:"डिलीवरी: 48 घंटे",
    getLocation:"मेरी लोकेशन लें", locationFetched:"लोकेशन मिल गई!",
    welcomeBack:"वापसी पर स्वागत", searchLaundry:"नज़दीकी लॉन्ड्री खोजें...",
    hero1:"साफ़ कपड़े", hero2:"48 घंटों में", hero3:"सबसे नज़दीकी लॉन्ड्री",
    selectService:"सेवाएं चुनें", perItem:"प्रति वस्तु",
    invoice:"इनवॉइस", downloadInvoice:"इनवॉइस डाउनलोड करें",
    fifoQueue:"FIFO कार्य सूची", dueIn:"समय शेष", hours:"घंटे", overdue:"देर हो गई",
    challan:"COD चालान", submitChallan:"चालान जमा करें", pendingCOD:"लंबित COD",
    deliveryComplete:"डिलीवरी पूर्ण", deliveryIncomplete:"अधूरी डिलीवरी",
    todayCOD:"आज का COD संग्रह", challanHistory:"चालान इतिहास",
    addPartner:"लॉन्ड्री पार्टनर जोड़ें", regSuccess:"पंजीकरण सफल!",
    gsSheet:"Google Sheet सिंक", synced:"सिंक हुआ", syncNow:"अभी सिंक करें",
    reminder:"रिमाइंडर", sendReminder:"रिमाइंडर भेजें", reminderSent:"रिमाइंडर भेजा!",
  },
  mr: {
    appName:"वॉशनिअर", tagline:"तुमच्या दारात लॉन्ड्री",
    login:"लॉगिन", register:"नोंदणी", email:"ईमेल आयडी", password:"पासवर्ड",
    name:"पूर्ण नाव", address:"पत्ता", pincode:"पिनकोड", contact:"संपर्क क्र.",
    lat:"अक्षांश", lng:"रेखांश", shopPhoto:"दुकान/मालक फोटो URL",
    customer:"ग्राहक", partner:"लॉन्ड्री पार्टनर", admin:"अॅडमिन", delivery:"डिलिव्हरी पर्सन",
    dashboard:"डॅशबोर्ड", orders:"माझे ऑर्डर", newOrder:"ऑर्डर द्या",
    nearby:"जवळची लॉन्ड्री", tracking:"ऑर्डर ट्रॅक", logout:"लॉगआउट",
    services:"सेवा", wash:"धुलाई", iron:"इस्त्री", colour:"रंगाई", dry:"ड्राय क्लिनिंग",
    pickup:"माझ्या पत्त्यावरून पिकअप", items:"वस्तूंची संख्या",
    deliveryCharge:"डिलिव्हरी शुल्क", pickupCharge:"पिकअप शुल्क",
    totalAmount:"एकूण रक्कम", placeOrder:"ऑर्डर द्या (कॅश ऑन डिलिव्हरी)",
    pending:"प्रलंबित", completed:"पूर्ण", inProgress:"प्रगतीत",
    orderPlaced:"ऑर्डर झाला", pickedUp:"पिकअप झाला", atLaundry:"लॉन्ड्रीत",
    readyForDelivery:"डिलिव्हरीसाठी तयार", outForDelivery:"डिलिव्हरीवर", delivered:"डिलिव्हर झाले",
    distance:"अंतर", within2km:"2 KM आत", noNearby:"2 KM मध्ये लॉन्ड्री नाही",
    adminFee:"अॅडमिन शुल्क (5%)", deliveryTime:"डिलिव्हरी: 48 तास",
    getLocation:"माझे स्थान घ्या", locationFetched:"स्थान मिळाले!",
    welcomeBack:"परत स्वागत", searchLaundry:"जवळची लॉन्ड्री शोधा...",
    hero1:"स्वच्छ कपडे", hero2:"48 तासांत", hero3:"सर्वात जवळची लॉन्ड्री",
    selectService:"सेवा निवडा", perItem:"प्रति वस्तू",
    invoice:"इनव्हॉइस", downloadInvoice:"इनव्हॉइस डाउनलोड करा",
    fifoQueue:"FIFO कार्य रांग", dueIn:"उरलेला वेळ", hours:"तास", overdue:"उशीर झाला",
    challan:"COD चलन", submitChallan:"चलन सादर करा", pendingCOD:"प्रलंबित COD",
    deliveryComplete:"डिलिव्हरी पूर्ण", deliveryIncomplete:"अपूर्ण डिलिव्हरी",
    todayCOD:"आजचे COD संकलन", challanHistory:"चलन इतिहास",
    addPartner:"लॉन्ड्री पार्टनर जोडा", regSuccess:"नोंदणी यशस्वी!",
    gsSheet:"Google Sheet सिंक", synced:"सिंक झाले", syncNow:"आत्ता सिंक करा",
    reminder:"स्मरणपत्र", sendReminder:"स्मरणपत्र पाठवा", reminderSent:"स्मरणपत्र पाठवले!",
  }
};

// ============================================================
// PRICING CONSTANTS
// ============================================================
const DELIVERY_CHARGES = { 0.5:10, 1:20, 1.5:30, 2:40 };
const ITEM_CHARGES = { 10:0, 15:15, 20:30, 25:45 };
const SERVICE_PRICES = { wash:7, iron:7, colour:40, dry:50 };
const PICKUP_CHARGE_PER_ITEM = 3;
const ADMIN_FEE_PERCENT = 5;
const FREE_ORDERS_LIMIT = 5;
const ORDER_STATUSES = ["orderPlaced","pickedUp","atLaundry","readyForDelivery","outForDelivery","delivered"];
const STATUS_COLORS = { orderPlaced:"#6366f1", pickedUp:"#f59e0b", atLaundry:"#3b82f6", readyForDelivery:"#8b5cf6", outForDelivery:"#f97316", delivered:"#10b981" };

// ============================================================
// MOCK DATA
// ============================================================
const INIT_PARTNERS = [
  { id:"p1", name:"Ramesh Sharma", businessName:"Sharma Laundry & Dry Clean", email:"sharma@wash.com", password:"pass123", contact:"9876543210", address:"MG Road, Nagpur", pincode:"440001", lat:21.1458, lng:79.0882, photo:"https://placehold.co/100x100/4f46e5/white?text=SL", services:["wash","iron","dry"], completedOrders:7, businessType:"proprietorship" },
  { id:"p2", name:"Kiran Patel", businessName:"CleanKing Laundry", email:"cleanking@wash.com", password:"pass123", contact:"9123456780", address:"Sadar, Nagpur", pincode:"440001", lat:21.1500, lng:79.0900, photo:"https://placehold.co/100x100/0891b2/white?text=CK", services:["wash","iron","colour","dry"], completedOrders:3, businessType:"partnership" },
  { id:"p3", name:"Sunil Wankhede", businessName:"WhiteWash Pro", email:"white@wash.com", password:"pass123", contact:"9988776655", address:"Dharampeth, Nagpur", pincode:"440010", lat:21.1380, lng:79.0760, photo:"https://placehold.co/100x100/059669/white?text=WW", services:["wash","colour"], completedOrders:12, businessType:"proprietorship" },
];
const INIT_CUSTOMERS = [
  { id:"c1", name:"Rahul Patil", email:"rahul@gmail.com", password:"pass123", contact:"9812345678", address:"Civil Lines, Nagpur", pincode:"440001", lat:21.1470, lng:79.0870 },
];
const INIT_DELIVERY = [
  { id:"d1", name:"Amit Kumar", email:"amit@deliver.com", password:"pass123", contact:"9900112233", zone:"Nagpur Central" },
  { id:"d2", name:"Suresh Rao", email:"suresh@deliver.com", password:"pass123", contact:"9911223344", zone:"Nagpur South" },
];
const INIT_ORDERS = [
  { id:"ORD001", customerId:"c1", partnerId:"p1", deliveryPersonId:"d1", services:["wash","iron"], items:10, pickup:true, deliveryKm:1, status:"delivered", amount:120, date:"2024-01-10", placedAt:Date.now()-172800000, invoiceGenerated:true, codCollected:true },
  { id:"ORD002", customerId:"c1", partnerId:"p2", deliveryPersonId:"d1", services:["wash"], items:15, pickup:false, deliveryKm:0.5, status:"outForDelivery", amount:95, date:new Date().toISOString().slice(0,10), placedAt:Date.now()-36000000, invoiceGenerated:false, codCollected:false },
  { id:"ORD003", customerId:"c1", partnerId:"p1", deliveryPersonId:"d2", services:["dry"], items:10, pickup:false, deliveryKm:1.5, status:"readyForDelivery", amount:540, date:new Date().toISOString().slice(0,10), placedAt:Date.now()-50000000, invoiceGenerated:false, codCollected:false },
];
const INIT_CHALLANS = [];

// ============================================================
// UTILS
// ============================================================
function getDistanceKm(la1,lo1,la2,lo2){const R=6371,dL=((la2-la1)*Math.PI)/180,dO=((lo2-lo1)*Math.PI)/180,a=Math.sin(dL/2)**2+Math.cos((la1*Math.PI)/180)*Math.cos((la2*Math.PI)/180)*Math.sin(dO/2)**2;return R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));}
function getNearestKmSlot(km){return [0.5,1,1.5,2].find(s=>km<=s)||2;}
function getItemSlot(n){return [10,15,20,25].find(s=>n<=s)||25;}
function calcOrderAmount(services,items,pickup,deliveryKm){
  const svcTotal=services.reduce((a,s)=>a+(SERVICE_PRICES[s]||0),0)*items;
  const slot=getNearestKmSlot(deliveryKm);
  const delCharge=DELIVERY_CHARGES[slot]||40;
  const itemCharge=ITEM_CHARGES[getItemSlot(items)]||0;
  const pkpCharge=pickup?items*PICKUP_CHARGE_PER_ITEM:0;
  return{svcTotal,delCharge,itemCharge,pkpCharge,total:svcTotal+delCharge+itemCharge+pkpCharge};
}
function calcAdminFee(amount){return Math.round(amount*ADMIN_FEE_PERCENT/100);}
function formatDate(ts){return new Date(ts).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});}
function hoursLeft(placedAt){return Math.max(0,Math.round((48*3600000-(Date.now()-placedAt))/3600000));}

// ============================================================
// INVOICE GENERATOR (text/downloadable)
// ============================================================
function generateInvoiceText(order, customer, partner) {
  const p = calcOrderAmount(order.services||[], order.items, order.pickup, order.deliveryKm);
  const lines = [
    "=".repeat(48),
    "          🧺 WASHNEAR INVOICE",
    "=".repeat(48),
    `Invoice No : INV-${order.id}`,
    `Date       : ${order.date}`,
    `Order ID   : ${order.id}`,
    "-".repeat(48),
    "CUSTOMER DETAILS",
    `Name       : ${customer?.name||"N/A"}`,
    `Contact    : ${customer?.contact||"N/A"}`,
    `Address    : ${customer?.address||"N/A"}`,
    `Pincode    : ${customer?.pincode||"N/A"}`,
    "-".repeat(48),
    "LAUNDRY PARTNER",
    `Name       : ${partner?.businessName||partner?.name||"N/A"}`,
    `Address    : ${partner?.address||"N/A"}`,
    `Contact    : ${partner?.contact||"N/A"}`,
    "-".repeat(48),
    "ORDER DETAILS",
    `Services   : ${order.services?.join(", ")||"N/A"}`,
    `Items      : ${order.items} nos`,
    `Pickup     : ${order.pickup?"Yes (₹"+order.items*PICKUP_CHARGE_PER_ITEM+")":"No"}`,
    `Distance   : ${order.deliveryKm} km`,
    "-".repeat(48),
    "CHARGES BREAKUP",
    `Service Charges  : ₹${p.svcTotal}`,
    `Delivery Charge  : ₹${p.delCharge}`,
    `Item Surcharge   : ₹${p.itemCharge}`,
    `Pickup Charge    : ₹${p.pkpCharge}`,
    "-".repeat(48),
    `TOTAL AMOUNT     : ₹${p.total}`,
    `Payment Mode     : CASH ON DELIVERY`,
    `Admin Fee (5%)   : ₹${calcAdminFee(p.total)}`,
    "=".repeat(48),
    "Thank you for using WashNear!",
    "Delivery within 48 hours guaranteed.",
    "=".repeat(48),
  ];
  return lines.join("\n");
}

// ── Fixed: uses data: URI so it works in sandboxed iframes ──
function downloadInvoice(text, orderId) {
  try {
    const uri = "data:text/plain;charset=utf-8," + encodeURIComponent(text);
    const a = document.createElement("a");
    a.href = uri;
    a.download = `WashNear_Invoice_${orderId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch(e) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text)
        .then(() => alert("✅ Invoice copied to clipboard!\nPaste into Notepad / Word to save."))
        .catch(() => alert("Please use the Print/PDF button instead."));
    }
  }
}

// Opens a beautiful printable HTML invoice in a new window → Print → Save as PDF
function printInvoiceHTML(order, customer, partner) {
  const p = calcOrderAmount(order.services||[], order.items, order.pickup, order.deliveryKm);
  const esc = (s) => String(s||"N/A").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>WashNear Invoice INV-${order.id}</title>
  <style>
    *{margin:0;padding:0;box-sizing:border-box;}
    body{font-family:'Segoe UI',Arial,sans-serif;background:#f0f4ff;color:#1a1a2e;}
    .wrap{max-width:580px;margin:20px auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,.15);}
    .hdr{background:linear-gradient(135deg,#4f46e5,#6d28d9);color:#fff;padding:28px 28px 20px;text-align:center;}
    .hdr h1{font-size:24px;font-weight:900;letter-spacing:2px;}
    .hdr .sub{opacity:.8;font-size:12px;margin-top:3px;}
    .inv-chip{display:inline-block;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.4);border-radius:20px;padding:5px 18px;font-size:18px;font-weight:800;color:#fde68a;margin-top:10px;}
    .body{padding:20px 24px;}
    .sec{border:1px solid #e2e8f0;border-radius:10px;margin-bottom:14px;overflow:hidden;}
    .sec-head{background:#f8faff;padding:8px 14px;font-size:10px;font-weight:800;color:#4f46e5;text-transform:uppercase;letter-spacing:1px;border-bottom:1px solid #e2e8f0;}
    .row{display:flex;justify-content:space-between;padding:7px 14px;font-size:12.5px;border-bottom:1px solid #f8faff;}
    .row:last-child{border-bottom:none;}
    .lbl{color:#64748b;}
    .val{font-weight:600;text-align:right;max-width:58%;word-break:break-word;}
    .total{display:flex;justify-content:space-between;background:#4f46e5;color:#fff;padding:14px 20px;font-size:18px;font-weight:800;margin:0 0 12px;}
    .cod{background:#fef3c7;border:2px solid #f59e0b;border-radius:10px;padding:11px;text-align:center;font-weight:700;color:#92400e;font-size:14px;margin:0 0 14px;}
    .footer{text-align:center;font-size:11px;color:#94a3b8;padding:14px;border-top:1px solid #f1f5f9;}
    .prbtn{background:#4f46e5;color:#fff;border:none;width:100%;padding:13px;font-size:14px;font-weight:700;cursor:pointer;display:block;margin-bottom:0;}
    .prbtn:hover{background:#3730a3;}
    @media print{.prbtn{display:none!important;}body{background:#fff;}.wrap{box-shadow:none;margin:0;border-radius:0;}}
  </style></head><body>
  <div class="wrap">
    <button class="prbtn" onclick="window.print()">🖨️ Print this Invoice &nbsp;/&nbsp; Save as PDF (Ctrl+P)</button>
    <div class="hdr">
      <h1>🧺 WASHNEAR</h1>
      <div class="sub">Official Laundry Service Invoice</div>
      <div class="inv-chip">INV-${esc(order.id)}</div>
    </div>
    <div class="body">
      <div class="sec">
        <div class="sec-head">📋 Invoice Info</div>
        <div class="row"><span class="lbl">Invoice No</span><span class="val">INV-${esc(order.id)}</span></div>
        <div class="row"><span class="lbl">Order ID</span><span class="val">${esc(order.id)}</span></div>
        <div class="row"><span class="lbl">Date</span><span class="val">${esc(order.date)}</span></div>
        <div class="row"><span class="lbl">Payment</span><span class="val" style="color:#f97316;font-weight:700;">Cash on Delivery</span></div>
        <div class="row"><span class="lbl">Delivery SLA</span><span class="val">Within 48 Hours</span></div>
      </div>
      <div class="sec">
        <div class="sec-head">👤 Customer</div>
        <div class="row"><span class="lbl">Name</span><span class="val">${esc(customer?.name)}</span></div>
        <div class="row"><span class="lbl">Contact</span><span class="val">${esc(customer?.contact)}</span></div>
        <div class="row"><span class="lbl">Address</span><span class="val">${esc(customer?.address)}</span></div>
        <div class="row"><span class="lbl">Pincode</span><span class="val">${esc(customer?.pincode)}</span></div>
      </div>
      <div class="sec">
        <div class="sec-head">🧺 Laundry Partner</div>
        <div class="row"><span class="lbl">Name</span><span class="val">${esc(partner?.businessName||partner?.name)}</span></div>
        <div class="row"><span class="lbl">Address</span><span class="val">${esc(partner?.address)}</span></div>
        <div class="row"><span class="lbl">Contact</span><span class="val">${esc(partner?.contact)}</span></div>
      </div>
      <div class="sec">
        <div class="sec-head">📦 Order Details</div>
        <div class="row"><span class="lbl">Services</span><span class="val">${esc((order.services||[]).join(", "))}</span></div>
        <div class="row"><span class="lbl">Items</span><span class="val">${esc(order.items)} nos</span></div>
        <div class="row"><span class="lbl">Pickup</span><span class="val">${order.pickup?"Yes (₹"+(order.items*3)+")":"No"}</span></div>
        <div class="row"><span class="lbl">Distance</span><span class="val">${esc(order.deliveryKm)} km</span></div>
      </div>
      <div class="sec">
        <div class="sec-head">💰 Charges</div>
        <div class="row"><span class="lbl">Service Charges</span><span class="val">₹${p.svcTotal}</span></div>
        <div class="row"><span class="lbl">Delivery (${order.deliveryKm}km)</span><span class="val">₹${p.delCharge}</span></div>
        <div class="row"><span class="lbl">Item Surcharge</span><span class="val">₹${p.itemCharge}</span></div>
        <div class="row"><span class="lbl">Pickup Charge</span><span class="val">₹${p.pkpCharge}</span></div>
        <div class="row"><span class="lbl">Admin Fee (5%)</span><span class="val" style="color:#94a3b8;">₹${calcAdminFee(p.total)}</span></div>
      </div>
      <div class="total"><span>TOTAL AMOUNT</span><span>₹${p.total}</span></div>
      <div class="cod">💵 Cash on Delivery — Pay ₹${p.total} when your clothes arrive</div>
      <div class="footer">Thank you for using WashNear! · Guaranteed delivery within 48 hours<br>For support contact your laundry partner directly.</div>
    </div>
  </div></body></html>`;
  const w = window.open("", "_blank", "width=660,height=860,scrollbars=yes,resizable=yes");
  if (w) { w.document.open(); w.document.write(html); w.document.close(); }
  else {
    // popup blocked — fallback to data: URI download of text
    downloadInvoice(generateInvoiceText(order, customer, partner), order.id);
    alert("Tip: Allow popups for this site to get the full PDF-quality invoice.");
  }
}

// ============================================================
// ── Helper: always show Business Name to customers; fallback to owner name ──
const pName = (p) => (p?.businessName && p.businessName.trim()) ? p.businessName.trim() : (p?.name || "");

// GOOGLE SHEET DATA — in-app viewer + CSV copy/download
// ============================================================
function buildCSV(type, data) {
  let csv = "";
  if (type === "customers") {
    csv = "ID,Name,Email,Contact,Address,Pincode,Latitude,Longitude\r\n";
    data.forEach(c => {
      csv += `${c.id},"${c.name}","${c.email}","${c.contact}","${c.address||""}","${c.pincode||""}","${c.lat||""}","${c.lng||""}"\r\n`;
    });
  } else if (type === "partners") {
    csv = "ID,Name,Email,Contact,Address,Pincode,Latitude,Longitude,Services,CompletedOrders\r\n";
    data.forEach(p => {
      csv += `${p.id},"${p.name}","${p.email}","${p.contact}","${p.address||""}","${p.pincode||""}","${p.lat||""}","${p.lng||""}","${(p.services||[]).join('|')}","${p.completedOrders||0}"\r\n`;
    });
  } else if (type === "orders") {
    csv = "OrderID,CustomerID,PartnerID,Services,Items,Pickup,DeliveryKm,Amount,Status,Date\r\n";
    data.forEach(o => {
      csv += `${o.id},"${o.customerId}","${o.partnerId}","${(o.services||[]).join('|')}","${o.items}","${o.pickup}","${o.deliveryKm}","${o.amount}","${o.status}","${o.date}"\r\n`;
    });
  }
  return csv;
}

function exportToGSheet(type, data) {
  const csv = buildCSV(type, data);
  // Method 1: data URI download (works without blob/URL.createObjectURL)
  try {
    const b64 = btoa(unescape(encodeURIComponent(csv)));
    const a = document.createElement("a");
    a.href = "data:text/csv;base64," + b64;
    a.download = `WashNear_${type}_${new Date().toISOString().slice(0,10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return { ok: true };
  } catch(e) {
    // Method 2: copy to clipboard
    if (navigator.clipboard) {
      navigator.clipboard.writeText(csv)
        .then(() => alert(`✅ ${type} CSV copied to clipboard!\n\nTo import into Google Sheets:\n1. Open sheets.google.com\n2. File → Import → Paste data\n3. Or paste in any spreadsheet app`))
        .catch(() => { return { ok: false, csv }; });
    }
    return { ok: false, csv };
  }
}

// ============================================================
// STYLES
// ============================================================
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@400;500;600;700&display=swap');
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:'Poppins',sans-serif;background:#f0f4ff;color:#1a1a2e;}
:root{--p:#4f46e5;--pl:#818cf8;--pd:#3730a3;--a:#f97316;--g:#10b981;--r:#ef4444;--bg:#f0f4ff;--card:#fff;--bd:#e2e8f0;--tx:#1a1a2e;--mt:#64748b;--sh:0 4px 24px rgba(79,70,229,0.10);}
.app{min-height:100vh;}
/* NAV */
.nav{background:#fff;border-bottom:2px solid var(--bd);padding:0 16px;display:flex;align-items:center;justify-content:space-between;height:58px;position:sticky;top:0;z-index:100;box-shadow:0 2px 12px rgba(79,70,229,0.08);}
.nav-brand{display:flex;align-items:center;gap:8px;font-family:'Nunito',sans-serif;font-weight:900;font-size:20px;color:var(--p);}
.nav-brand span{background:var(--p);color:#fff;padding:2px 8px;border-radius:8px;}
.nav-right{display:flex;align-items:center;gap:8px;}
.lang-sel{border:2px solid var(--bd);border-radius:8px;padding:4px 8px;font-size:13px;cursor:pointer;background:#fff;}
/* BUTTONS */
.btn{padding:10px 20px;border-radius:12px;font-weight:600;font-size:14px;cursor:pointer;border:none;transition:all .2s;font-family:'Poppins',sans-serif;}
.btn-p{background:var(--p);color:#fff;}.btn-p:hover{background:var(--pd);transform:translateY(-1px);}
.btn-a{background:var(--a);color:#fff;}.btn-a:hover{opacity:.9;}
.btn-g{background:var(--g);color:#fff;}
.btn-r{background:var(--r);color:#fff;}
.btn-o{background:transparent;border:2px solid var(--p);color:var(--p);}
.btn-sm{padding:6px 14px;font-size:12px;border-radius:8px;}
.btn-xs{padding:4px 10px;font-size:11px;border-radius:6px;}
/* CARDS */
.card{background:#fff;border-radius:16px;padding:18px;box-shadow:var(--sh);border:1px solid var(--bd);}
/* FORM */
.fg{margin-bottom:12px;}
.fg label{display:block;font-size:11px;font-weight:600;color:var(--mt);margin-bottom:3px;text-transform:uppercase;letter-spacing:.5px;}
.fi{width:100%;padding:10px 13px;border:2px solid var(--bd);border-radius:10px;font-size:14px;outline:none;transition:border .2s;background:#fafbff;font-family:'Poppins',sans-serif;}
.fi:focus{border-color:var(--p);background:#fff;}
.fs{width:100%;padding:10px 13px;border:2px solid var(--bd);border-radius:10px;font-size:14px;outline:none;background:#fafbff;font-family:'Poppins',sans-serif;}
/* BADGE */
.badge{display:inline-block;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:700;}
.bg-g{background:#d1fae5;color:#065f46;}.bg-o{background:#fef3c7;color:#92400e;}
.bg-b{background:#dbeafe;color:#1e40af;}.bg-r{background:#fee2e2;color:#991b1b;}
.bg-v{background:#ede9fe;color:#5b21b6;}.bg-p{background:#e0e7ff;color:#3730a3;}
/* HERO */
.hero{background:linear-gradient(135deg,#4f46e5 0%,#6d28d9 50%,#0891b2 100%);color:#fff;padding:36px 20px;text-align:center;position:relative;overflow:hidden;}
.hero h1{font-family:'Nunito',sans-serif;font-size:28px;font-weight:900;line-height:1.2;}
.hero h1 span{color:#fde68a;}
.hero p{margin-top:6px;font-size:14px;opacity:.85;}
.hero-search{margin-top:18px;display:flex;background:#fff;border-radius:50px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,.15);max-width:460px;margin-left:auto;margin-right:auto;}
.hero-search input{flex:1;padding:13px 18px;border:none;outline:none;font-size:14px;color:var(--tx);}
.hero-search button{background:var(--a);color:#fff;border:none;padding:13px 22px;cursor:pointer;font-weight:700;}
/* GRIDS */
.g2{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;}
@media(max-width:600px){.g2,.g3,.g4{grid-template-columns:1fr;}}
@media(max-width:480px){.g2{grid-template-columns:1fr;}}
/* TABS */
.tabs{display:flex;gap:4px;background:#f1f5f9;padding:4px;border-radius:12px;margin-bottom:18px;overflow-x:auto;}
.tab{flex:1;min-width:fit-content;padding:8px 12px;border:none;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:var(--mt);transition:all .2s;font-family:'Poppins',sans-serif;white-space:nowrap;}
.tab.active{background:#fff;color:var(--p);box-shadow:0 2px 8px rgba(79,70,229,.12);}
/* AUTH */
.auth-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#4f46e5,#6d28d9,#0891b2);padding:20px;}
.auth-card{background:#fff;border-radius:24px;padding:28px;max-width:440px;width:100%;box-shadow:0 20px 60px rgba(0,0,0,.25);}
.auth-logo{text-align:center;margin-bottom:20px;}
.auth-logo h2{font-family:'Nunito',sans-serif;font-size:26px;font-weight:900;color:var(--p);}
.auth-logo p{color:var(--mt);font-size:13px;}
.auth-type{display:flex;gap:0;border:2px solid var(--bd);border-radius:10px;overflow:hidden;margin-bottom:18px;}
.auth-type button{flex:1;padding:9px;border:none;background:transparent;font-size:12px;font-weight:600;cursor:pointer;font-family:'Poppins',sans-serif;color:var(--mt);}
.auth-type button.active{background:var(--p);color:#fff;}
/* STATS */
.stat{background:#fff;border-radius:14px;padding:16px;text-align:center;box-shadow:var(--sh);border:1px solid var(--bd);}
.stat-v{font-size:26px;font-weight:800;font-family:'Nunito',sans-serif;color:var(--p);}
.stat-l{font-size:11px;color:var(--mt);margin-top:2px;}
/* SECTION */
.sec{padding:16px;max-width:920px;margin:0 auto;}
.sec-title{font-size:16px;font-weight:700;color:var(--tx);margin-bottom:14px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
/* TRACK */
.trk-step{display:flex;align-items:flex-start;gap:12px;padding:8px 0;position:relative;}
.trk-dot{width:20px;height:20px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:#fff;}
.trk-line{position:absolute;left:9px;top:30px;width:2px;height:calc(100% - 20px);background:var(--bd);}
/* PARTNER CARD */
.pc{border-radius:16px;overflow:hidden;background:#fff;box-shadow:var(--sh);border:1px solid var(--bd);cursor:pointer;transition:all .2s;}
.pc:hover{transform:translateY(-3px);box-shadow:0 12px 40px rgba(79,70,229,.18);}
.pc-img{width:100%;height:100px;object-fit:cover;background:linear-gradient(135deg,#e0e7ff,#dbeafe);display:flex;align-items:center;justify-content:center;font-size:36px;}
.pc-body{padding:12px;}
/* BOTTOM NAV */
.bnav{position:fixed;bottom:0;left:0;right:0;background:#fff;border-top:2px solid var(--bd);display:flex;z-index:99;box-shadow:0 -4px 16px rgba(79,70,229,.08);}
.bnav-item{flex:1;display:flex;flex-direction:column;align-items:center;padding:9px 4px 13px;cursor:pointer;border:none;background:transparent;font-size:10px;font-weight:600;color:var(--mt);transition:color .2s;}
.bnav-item.active{color:var(--p);}
.bnav-item svg{width:21px;height:21px;margin-bottom:2px;}
.pb{padding-bottom:75px;}
/* OVERLAY */
.ov{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:200;display:flex;align-items:center;justify-content:center;padding:16px;}
.modal{background:#fff;border-radius:20px;padding:22px;max-width:500px;width:100%;max-height:88vh;overflow-y:auto;box-shadow:0 20px 60px rgba(0,0,0,.3);}
/* FIFO */
.fifo-row{background:#fff;border-radius:12px;border:2px solid var(--bd);padding:12px 14px;margin-bottom:8px;position:relative;}
.fifo-row.urgent{border-color:var(--r);background:#fff5f5;}
.fifo-row.warn{border-color:var(--a);background:#fffbf0;}
.fifo-badge{position:absolute;top:-8px;left:12px;background:var(--p);color:#fff;padding:2px 10px;border-radius:20px;font-size:10px;font-weight:700;}
.fifo-badge.red{background:var(--r);}
/* CHALLAN */
.challan-card{background:linear-gradient(135deg,#1e1b4b,#312e81);color:#fff;border-radius:16px;padding:20px;margin-bottom:14px;}
/* TIMELINE */
.tl-bar{background:#e0e7ff;border-radius:50px;height:7px;overflow:hidden;margin:6px 0;}
.tl-fill{background:linear-gradient(90deg,var(--p),var(--a));height:100%;border-radius:50px;transition:width .5s;}
/* SERVICE CHIP */
.sc{padding:6px 12px;border-radius:20px;border:2px solid var(--bd);font-size:12px;font-weight:600;cursor:pointer;transition:all .2s;background:#fff;}
.sc.sel{background:var(--p);color:#fff;border-color:var(--p);}
/* COD */
.cod-banner{background:linear-gradient(90deg,#fef3c7,#fffbeb);border:2px solid #f59e0b;border-radius:12px;padding:11px 14px;display:flex;align-items:center;gap:10px;font-size:13px;font-weight:600;}
/* GSHEET */
.gs-banner{background:linear-gradient(90deg,#d1fae5,#ecfdf5);border:2px solid #10b981;border-radius:12px;padding:11px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;}
/* INVOICE PRE */
.inv-pre{background:#1e1b4b;color:#a5f3fc;font-family:monospace;font-size:12px;padding:16px;border-radius:12px;overflow-x:auto;white-space:pre;line-height:1.6;}
/* ALERT */
.alert{padding:11px 15px;border-radius:10px;font-size:13px;font-weight:600;margin-bottom:10px;}
.al-g{background:#d1fae5;color:#065f46;border:1px solid #6ee7b7;}
.al-r{background:#fee2e2;color:#991b1b;border:1px solid #fca5a5;}
.al-b{background:#dbeafe;color:#1e40af;border:1px solid #93c5fd;}
.al-o{background:#fef3c7;color:#92400e;border:1px solid #fcd34d;}
/* DIV */
.dv{border:none;border-top:1px solid var(--bd);margin:14px 0;}
/* LOC BTN */
.loc-btn{display:flex;align-items:center;gap:6px;background:#eef2ff;color:var(--p);border:2px solid #c7d2fe;border-radius:8px;padding:8px 14px;font-size:13px;font-weight:600;cursor:pointer;width:100%;justify-content:center;margin-top:4px;}
/* REMINDER */
.remind-box{background:#fef9c3;border:2px solid #fbbf24;border-radius:12px;padding:12px;margin-bottom:8px;}
/* ORDER ROW */
.or{display:flex;align-items:center;justify-content:space-between;padding:11px 14px;background:#f8faff;border-radius:10px;border:1px solid var(--bd);margin-bottom:8px;}
/* MAP PH */
.map-ph{background:linear-gradient(135deg,#dbeafe,#e0e7ff);border-radius:12px;height:180px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:6px;border:2px dashed #818cf8;}
::-webkit-scrollbar{width:5px;}::-webkit-scrollbar-thumb{background:#c7d2fe;border-radius:3px;}
/* DIST CHIP */
.dist-chip{position:absolute;top:7px;right:7px;background:rgba(79,70,229,.88);color:#fff;border-radius:20px;padding:3px 9px;font-size:10px;font-weight:700;}
/* PENDING POPUP */
.popup-dot{position:absolute;top:-4px;right:-4px;width:10px;height:10px;background:var(--r);border-radius:50%;animation:pulse 1.4s infinite;}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:.5;transform:scale(1.4);}}
/* OTP */
.otp-wrap{display:flex;gap:10px;justify-content:center;margin:16px 0;}
.otp-box{width:52px;height:58px;border:2px solid var(--bd);border-radius:12px;font-size:24px;font-weight:800;text-align:center;outline:none;font-family:'Nunito',sans-serif;color:var(--p);transition:border .2s;background:#fafbff;}
.otp-box:focus{border-color:var(--p);background:#fff;box-shadow:0 0 0 3px rgba(79,70,229,.15);}
.otp-box.filled{border-color:var(--p);background:#eef2ff;}
.otp-phone-box{display:flex;align-items:center;border:2px solid var(--bd);border-radius:10px;overflow:hidden;background:#fafbff;}
.otp-phone-pre{padding:10px 12px;background:#f1f5f9;font-weight:700;color:var(--mt);font-size:14px;border-right:2px solid var(--bd);}
.otp-phone-input{flex:1;padding:10px 12px;border:none;outline:none;font-size:15px;font-weight:600;background:transparent;font-family:'Poppins',sans-serif;letter-spacing:1px;}
.otp-timer{text-align:center;font-size:13px;color:var(--mt);margin-top:4px;}
.otp-timer b{color:var(--r);}
.otp-step-dot{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0;}
.forgot-link{display:block;text-align:center;color:var(--p);font-size:13px;font-weight:600;margin-top:10px;cursor:pointer;text-decoration:underline;}
.new-pwd-strength{height:4px;border-radius:4px;margin-top:4px;transition:all .3s;}
`;

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [lang, setLang] = useState("en");
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState("auth");
  const [customers, setCustomers] = useState(INIT_CUSTOMERS);
  const [partners, setPartners] = useState(INIT_PARTNERS);
  const [deliveryPersons] = useState(INIT_DELIVERY);
  const [orders, setOrders] = useState(INIT_ORDERS);
  const [challans, setChallans] = useState(INIT_CHALLANS);
  const [toast, setToast] = useState(null);
  const t = T[lang];

  const showToast = (msg, type="g") => { setToast({msg,type}); setTimeout(()=>setToast(null),3200); };

  const handleLogin = (type, email, password) => {
    if (type==="admin" && email==="admin@washnear.com" && password==="admin123") {
      setUser({type:"admin",data:{name:"Admin",email}}); setScreen("admin"); return;
    }
    const list = type==="customer"?customers:type==="partner"?partners:deliveryPersons;
    const found = list.find(u=>u.email===email&&u.password===password);
    if (found) { setUser({type,data:found}); setScreen(type); }
    else showToast("Invalid credentials","r");
  };

  // Lookup user by mobile for OTP recovery (all roles)
  const findUserByMobile = (mobile) => {
    const adminMobile = "9000000000"; // admin fixed mobile
    if (mobile === adminMobile) return { role:"admin", user:{ name:"Admin", email:"admin@washnear.com", contact:adminMobile } };
    const c = customers.find(u=>u.contact===mobile);
    if (c) return { role:"customer", user:c };
    const p = partners.find(u=>u.contact===mobile);
    if (p) return { role:"partner", user:p };
    const d = deliveryPersons.find(u=>u.contact===mobile);
    if (d) return { role:"delivery", user:d };
    return null;
  };

  const resetPassword = (mobile, newPassword) => {
    setCustomers(prev=>prev.map(u=>u.contact===mobile?{...u,password:newPassword}:u));
    setPartners(prev=>prev.map(u=>u.contact===mobile?{...u,password:newPassword}:u));
    // delivery persons are read-only in mock; in production update DB
    showToast("Password reset successful! Please login.","g");
  };

  const handleRegister = (type, data) => {
    const id = `${type[0]}${Date.now()}`;
    const nu = {...data, id, completedOrders:0};
    if (type==="customer") setCustomers(p=>[...p,nu]);
    else setPartners(p=>[...p,nu]);
    showToast(t.regSuccess,"g");
    return true;
  };

  const addPartnerByAdmin = (data) => {
    const id = `p${Date.now()}`;
    setPartners(p=>[...p,{...data,id,completedOrders:0}]);
    showToast("Partner added successfully!","g");
  };

  const placeOrder = (orderData) => {
    const id = `ORD${Date.now()}`;
    const no = {...orderData, id, status:"orderPlaced", date:new Date().toISOString().slice(0,10), placedAt:Date.now(), invoiceGenerated:false, codCollected:false};
    setOrders(p=>[...p,no]);
    showToast("Order placed! COD · 48hr delivery","g");
    return no;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(p=>p.map(o=>o.id===orderId?{...o,status}:o));
    if (status==="delivered") setPartners(p=>p.map(pt=>pt.id===user?.data?.id?{...pt,completedOrders:(pt.completedOrders||0)+1}:pt));
  };

  const submitChallan = (challan) => {
    setChallans(p=>[...p,{...challan,id:`CH${Date.now()}`,submittedAt:Date.now()}]);
    challan.orderIds.forEach(oid => setOrders(p=>p.map(o=>o.id===oid?{...o,codCollected:true}:o)));
    showToast("Challan submitted!","g");
  };

  return (
    <div className="app">
      <style>{CSS}</style>
      {toast && <div style={{position:'fixed',top:66,right:14,zIndex:999,minWidth:230,maxWidth:320}}>
        <div className={`alert al-${toast.type}`}>{toast.msg}</div></div>}
      <Navbar t={t} lang={lang} setLang={setLang} user={user} logout={()=>{setUser(null);setScreen("auth");}} />
      {screen==="auth" && <AuthScreen t={t} onLogin={handleLogin} onRegister={handleRegister} findUserByMobile={findUserByMobile} resetPassword={resetPassword} />}
      {screen==="customer" && <CustomerApp t={t} user={user.data} partners={partners} orders={orders.filter(o=>o.customerId===user.data.id)} placeOrder={placeOrder} customers={customers} showToast={showToast} />}
      {screen==="partner" && <PartnerApp t={t} user={user.data} orders={orders.filter(o=>o.partnerId===user.data.id)} updateStatus={updateOrderStatus} customers={customers} showToast={showToast} />}
      {screen==="admin" && <AdminApp t={t} customers={customers} partners={partners} orders={orders} challans={challans} addPartner={addPartnerByAdmin} updateStatus={updateOrderStatus} deliveryPersons={deliveryPersons} showToast={showToast} setCustomers={setCustomers} setPartners={setPartners} setOrders={setOrders} />}
      {screen==="delivery" && <DeliveryApp t={t} user={user.data} orders={orders} submitChallan={submitChallan} challans={challans} customers={customers} partners={partners} showToast={showToast} />}
    </div>
  );
}

// ============================================================
// NAVBAR
// ============================================================
function Navbar({t,lang,setLang,user,logout}){
  return(
    <nav className="nav">
      <div className="nav-brand"><span>🧺</span>{t.appName}</div>
      <div className="nav-right">
        <select className="lang-sel" value={lang} onChange={e=>setLang(e.target.value)}>
          <option value="en">EN</option><option value="hi">हिं</option><option value="mr">मर</option>
        </select>
        {user && <button className="btn btn-o btn-sm" onClick={logout}>{t.logout}</button>}
      </div>
    </nav>
  );
}

// ============================================================
// AUTH — resets form after registration
// ============================================================
function AuthScreen({t,onLogin,onRegister,findUserByMobile,resetPassword}){
  const [mode,setMode]=useState("login");
  const [type,setType]=useState("customer");
  const [showForgot,setShowForgot]=useState(false);
  const [regTab,setRegTab]=useState(0); // 0=Basic, 1=Business, 2=Documents (partner only)
  const emptyForm={
    name:"",email:"",password:"",contact:"",address:"",pincode:"",lat:"",lng:"",
    photo:"",services:[],
    // Business fields (partner only)
    businessName:"",businessType:"proprietorship",gstNo:"",yearEst:"",
    // Documents (partner only)
    shopLicenceFile:null,shopLicenceName:"",shopLicenceB64:"",
    udyamFile:null,udyamName:"",udyamB64:"",udyamNo:"",
  };
  const [form,setForm]=useState(emptyForm);
  const [locMsg,setLocMsg]=useState("");
  const [regDone,setRegDone]=useState(false);
  const [formErr,setFormErr]=useState("");
  const countdown=useRef(null);

  const getLocation=()=>{
    if(navigator.geolocation){
      navigator.geolocation.getCurrentPosition(pos=>{
        setForm(f=>({...f,lat:pos.coords.latitude.toFixed(6),lng:pos.coords.longitude.toFixed(6)}));
        setLocMsg(t.locationFetched);
      },()=>setLocMsg("Location unavailable — enter manually."));
    }
  };

  // Base64 file reader
  const readFileB64=(file,cb)=>{
    const reader=new FileReader();
    reader.onload=(e)=>cb(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleFileUpload=(fieldKey,nameKey,b64Key,e)=>{
    const file=e.target.files[0];
    if(!file)return;
    const maxMB=5;
    if(file.size>maxMB*1024*1024){setFormErr(`File too large. Max ${maxMB}MB allowed.`);return;}
    setFormErr("");
    readFileB64(file,(b64)=>{
      setForm(f=>({...f,[fieldKey]:file,[nameKey]:file.name,[b64Key]:b64}));
    });
  };

  const clearFile=(nameKey,b64Key,fileKey)=>{
    setForm(f=>({...f,[fileKey]:null,[nameKey]:"",[b64Key]:""}));
  };

  const validateTab=(tabIdx)=>{
    if(tabIdx===0){
      if(!form.name)return"Full Name is required";
      if(!form.email)return"Email is required";
      if(!form.password||form.password.length<6)return"Password must be at least 6 characters";
      if(!form.contact||!/^\d{10}$/.test(form.contact))return"Valid 10-digit contact is required";
      if(!form.address)return"Address is required";
      if(!form.pincode)return"Pincode is required";
    }
    if(tabIdx===1&&type==="partner"){
      if(!form.businessName)return"Business Name is required";
    }
    return"";
  };

  const handleNext=()=>{
    const err=validateTab(regTab);
    if(err){setFormErr(err);return;}
    setFormErr("");
    setRegTab(r=>r+1);
  };

  const handleSubmit=()=>{
    if(mode==="login"){onLogin(type,form.email,form.password);return;}
    // Validate all tabs before final submit
    for(let i=0;i<(type==="partner"?3:1);i++){
      const err=validateTab(i);
      if(err){setFormErr(err);setRegTab(i);return;}
    }
    setFormErr("");
    const ok=onRegister(type,{...form,lat:parseFloat(form.lat)||0,lng:parseFloat(form.lng)||0});
    if(ok){
      setRegDone(true);
      let sec=3;
      countdown.current=setInterval(()=>{sec--;if(sec<=0){clearInterval(countdown.current);setRegDone(false);setForm(emptyForm);setLocMsg("");setRegTab(0);}},1000);
    }
  };

  const svcToggle=(s)=>setForm(f=>({...f,services:f.services.includes(s)?f.services.filter(x=>x!==s):[...f.services,s]}));

  const partnerTabs=["👤 Basic Info","🏪 Business","📄 Documents"];
  const isPartnerReg=type==="partner"&&mode==="register";

  if(showForgot) return(
    <ForgotPassword t={t} findUserByMobile={findUserByMobile} resetPassword={resetPassword} onBack={()=>setShowForgot(false)} />
  );

  return(
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo">
          <h2>🧺 {t.appName}</h2><p>{t.tagline}</p>
        </div>
        {regDone?(
          <div style={{textAlign:'center',padding:'30px 0'}}>
            <div style={{fontSize:56}}>🎉</div>
            <div style={{fontWeight:700,fontSize:18,color:'#10b981',marginTop:8}}>{t.regSuccess}</div>
            {isPartnerReg&&form.businessName&&<div style={{fontSize:13,color:'#4f46e5',marginTop:4,fontWeight:600}}>🏪 {form.businessName}</div>}
            <p style={{color:'#64748b',marginTop:6,fontSize:13}}>Redirecting for next user in 3 seconds...</p>
            <div style={{width:60,height:60,borderRadius:'50%',border:'4px solid #10b981',display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,fontWeight:800,color:'#10b981',margin:'16px auto'}}>3</div>
          </div>
        ):(
        <>
          {/* Role selector */}
          <div className="auth-type">
            {["customer","partner","admin","delivery"].map(tp=>(
              <button key={tp} className={type===tp?"active":""} onClick={()=>{setType(tp);setRegTab(0);setFormErr("");}}>{t[tp]||tp}</button>
            ))}
          </div>

          {/* Login / Register switcher */}
          <div className="tabs">
            <button className={`tab${mode==="login"?" active":""}`} onClick={()=>{setMode("login");setRegTab(0);setFormErr("");}}>
              {t.login}
            </button>
            {type!=="admin" && (
              <button className={`tab${mode==="register"?" active":""}`} onClick={()=>{setMode("register");setRegTab(0);setFormErr("");}}>
                {t.register}
              </button>
            )}
          </div>

          {type==="admin" && <div className="alert al-b">admin@washnear.com / admin123</div>}
          {type==="delivery" && mode==="login" && <div className="alert al-b">amit@deliver.com / pass123</div>}

          {/* ── LOGIN FORM ── */}
          {mode==="login" && <>
            <div className="fg"><label>{t.email}</label><input className="fi" type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}/></div>
            <div className="fg"><label>{t.password}</label><input className="fi" type="password" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))}/></div>
            <button className="btn btn-p" style={{width:"100%",marginTop:8}} onClick={handleSubmit}>{t.login}</button>
            <span className="forgot-link" onClick={()=>setShowForgot(true)}>🔐 Forgot Email / Password? Recover via Mobile OTP</span>
          </>}

          {/* ── REGISTER FORM — CUSTOMER / DELIVERY ── */}
          {mode==="register" && type!=="partner" && <>
            <div className="fg"><label>{t.name}</label><input className="fi" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></div>
            <div className="fg"><label>{t.email}</label><input className="fi" type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}/></div>
            <div className="fg"><label>{t.password}</label><input className="fi" type="password" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))}/></div>
            <div className="fg"><label>{t.contact}</label><input className="fi" value={form.contact} onChange={e=>setForm(f=>({...f,contact:e.target.value}))}/></div>
            <div className="fg"><label>{t.address}</label><input className="fi" value={form.address} onChange={e=>setForm(f=>({...f,address:e.target.value}))}/></div>
            <div className="g2">
              <div className="fg"><label>{t.pincode}</label><input className="fi" value={form.pincode} onChange={e=>setForm(f=>({...f,pincode:e.target.value}))}/></div>
              <div className="fg"><label>{t.lat}</label><input className="fi" placeholder="21.1458" value={form.lat} onChange={e=>setForm(f=>({...f,lat:e.target.value}))}/></div>
            </div>
            <div className="fg"><label>{t.lng}</label><input className="fi" placeholder="79.0882" value={form.lng} onChange={e=>setForm(f=>({...f,lng:e.target.value}))}/></div>
            <button className="loc-btn" onClick={getLocation}>📍 {t.getLocation}</button>
            {locMsg&&<div style={{fontSize:11,color:'#4f46e5',marginTop:4}}>{locMsg}</div>}
            {formErr&&<div className="alert al-r" style={{marginTop:8}}>{formErr}</div>}
            <button className="btn btn-p" style={{width:"100%",marginTop:10}} onClick={handleSubmit}>{t.register}</button>
          </>}

          {/* ── REGISTER FORM — PARTNER (TABBED) ── */}
          {mode==="register" && type==="partner" && <>
            {/* Tab progress bar */}
            <div style={{display:'flex',marginBottom:16,gap:0,borderRadius:10,overflow:'hidden',border:'2px solid #e0e7ff'}}>
              {partnerTabs.map((lbl,i)=>(
                <button key={i} onClick={()=>{const err=i>regTab?validateTab(regTab):"";if(err){setFormErr(err);return;}setFormErr("");setRegTab(i);}}
                  style={{flex:1,padding:'9px 4px',border:'none',fontWeight:700,fontSize:11,cursor:'pointer',
                    background:i===regTab?'#4f46e5':i<regTab?'#e0e7ff':'#f8faff',
                    color:i===regTab?'#fff':i<regTab?'#3730a3':'#94a3b8',
                    borderRight:i<2?'1px solid #c7d2fe':'none',transition:'all .2s'}}>
                  {i<regTab?"✓ ":""}{lbl}
                </button>
              ))}
            </div>

            {/* TAB 0 — Basic Info */}
            {regTab===0 && <>
              <div className="fg"><label>{t.name} (Owner Name) *</label><input className="fi" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></div>
              <div className="fg"><label>{t.email} *</label><input className="fi" type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}/></div>
              <div className="fg"><label>{t.password} *</label><input className="fi" type="password" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))}/></div>
              <div className="fg"><label>{t.contact} *</label><input className="fi" type="tel" maxLength={10} value={form.contact} onChange={e=>setForm(f=>({...f,contact:e.target.value.replace(/\D/g,"").slice(0,10)}))}/></div>
              <div className="fg"><label>{t.address} *</label><input className="fi" value={form.address} onChange={e=>setForm(f=>({...f,address:e.target.value}))}/></div>
              <div className="g2">
                <div className="fg"><label>{t.pincode} *</label><input className="fi" value={form.pincode} onChange={e=>setForm(f=>({...f,pincode:e.target.value}))}/></div>
                <div className="fg"><label>{t.lat}</label><input className="fi" placeholder="21.1458" value={form.lat} onChange={e=>setForm(f=>({...f,lat:e.target.value}))}/></div>
              </div>
              <div className="fg"><label>{t.lng}</label><input className="fi" placeholder="79.0882" value={form.lng} onChange={e=>setForm(f=>({...f,lng:e.target.value}))}/></div>
              <button className="loc-btn" onClick={getLocation}>📍 {t.getLocation}</button>
              {locMsg&&<div style={{fontSize:11,color:'#4f46e5',marginTop:4}}>{locMsg}</div>}
            </>}

            {/* TAB 1 — Business Details */}
            {regTab===1 && <>
              <div style={{background:'linear-gradient(135deg,#eef2ff,#e0e7ff)',borderRadius:12,padding:12,marginBottom:14,border:'1px solid #c7d2fe'}}>
                <div style={{fontWeight:700,fontSize:13,color:'#3730a3'}}>🏪 Business Information</div>
                <div style={{fontSize:11,color:'#4f46e5',marginTop:2}}>This will appear on your public profile & invoices</div>
              </div>
              <div className="fg">
                <label>Business / Shop Name *</label>
                <input className="fi" placeholder="e.g. Sharma Laundry & Dry Clean" value={form.businessName} onChange={e=>setForm(f=>({...f,businessName:e.target.value}))}/>
                <div style={{fontSize:10,color:'#94a3b8',marginTop:3}}>This name will be shown to customers</div>
              </div>
              <div className="fg">
                <label>Business Type</label>
                <select className="fs" value={form.businessType} onChange={e=>setForm(f=>({...f,businessType:e.target.value}))}>
                  <option value="proprietorship">Sole Proprietorship</option>
                  <option value="partnership">Partnership</option>
                  <option value="pvt_ltd">Private Limited</option>
                  <option value="llp">LLP</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="fg">
                <label>GST Number <span style={{color:'#94a3b8',fontWeight:400}}>(optional)</span></label>
                <input className="fi" placeholder="22AAAAA0000A1Z5" value={form.gstNo} onChange={e=>setForm(f=>({...f,gstNo:e.target.value.toUpperCase()}))} maxLength={15}/>
              </div>
              <div className="fg">
                <label>Year Established <span style={{color:'#94a3b8',fontWeight:400}}>(optional)</span></label>
                <input className="fi" type="number" placeholder="e.g. 2015" min="1900" max={new Date().getFullYear()} value={form.yearEst} onChange={e=>setForm(f=>({...f,yearEst:e.target.value}))}/>
              </div>
              <div className="fg">
                <label>{t.shopPhoto} <span style={{color:'#94a3b8',fontWeight:400}}>(URL, optional)</span></label>
                <input className="fi" placeholder="https://..." value={form.photo} onChange={e=>setForm(f=>({...f,photo:e.target.value}))}/>
              </div>
              <div className="fg">
                <label>Services Offered *</label>
                <div style={{display:'flex',flexWrap:'wrap',gap:6,marginTop:4}}>
                  {["wash","iron","colour","dry"].map(s=>(
                    <button key={s} className={`sc${form.services.includes(s)?" sel":""}`} onClick={()=>svcToggle(s)}>{t[s]} ₹{SERVICE_PRICES[s]}</button>
                  ))}
                </div>
                {form.services.length===0&&<div style={{fontSize:10,color:'#ef4444',marginTop:4}}>Select at least one service</div>}
              </div>
            </>}

            {/* TAB 2 — Documents */}
            {regTab===2 && <>
              <div style={{background:'linear-gradient(135deg,#fef9c3,#fffbeb)',borderRadius:12,padding:12,marginBottom:14,border:'1px solid #fde68a'}}>
                <div style={{fontWeight:700,fontSize:13,color:'#92400e'}}>📄 Business Documents</div>
                <div style={{fontSize:11,color:'#b45309',marginTop:2}}>Upload for verification. All documents are stored securely. <b>Not mandatory</b> — can be added later.</div>
              </div>

              {/* Shop Licence */}
              <div style={{border:'2px dashed #c7d2fe',borderRadius:12,padding:14,marginBottom:14,background:'#fafbff'}}>
                <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:8}}>
                  <span style={{fontSize:22}}>🏪</span>
                  <div>
                    <div style={{fontWeight:700,fontSize:13}}>Shop / Trade Licence</div>
                    <div style={{fontSize:11,color:'#94a3b8'}}>PNG, JPG or PDF · Max 5 MB · <span style={{color:'#10b981',fontWeight:600}}>Optional</span></div>
                  </div>
                </div>
                {form.shopLicenceName?(
                  <div style={{background:'#f0fdf4',border:'1px solid #6ee7b7',borderRadius:8,padding:'8px 12px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                    <div style={{display:'flex',alignItems:'center',gap:8}}>
                      <span style={{fontSize:18}}>📎</span>
                      <div>
                        <div style={{fontSize:12,fontWeight:600,color:'#065f46'}}>{form.shopLicenceName}</div>
                        <div style={{fontSize:10,color:'#10b981'}}>✅ Uploaded successfully</div>
                      </div>
                    </div>
                    <button className="btn btn-r btn-xs" onClick={()=>clearFile("shopLicenceName","shopLicenceB64","shopLicenceFile")}>✕ Remove</button>
                  </div>
                ):(
                  <label style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8,background:'#eef2ff',border:'2px solid #c7d2fe',borderRadius:8,padding:'10px',cursor:'pointer',fontSize:13,fontWeight:600,color:'#4f46e5'}}>
                    <input type="file" accept="image/*,.pdf" style={{display:'none'}} onChange={e=>handleFileUpload("shopLicenceFile","shopLicenceName","shopLicenceB64",e)}/>
                    📤 Choose File to Upload
                  </label>
                )}
              </div>

              {/* Udyam Aadhaar */}
              <div style={{border:'2px dashed #fcd34d',borderRadius:12,padding:14,background:'#fffbf0'}}>
                <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:8}}>
                  <span style={{fontSize:22}}>🏛️</span>
                  <div>
                    <div style={{fontWeight:700,fontSize:13}}>Udyam Aadhaar / MSME Certificate</div>
                    <div style={{fontSize:11,color:'#94a3b8'}}>PNG, JPG or PDF · Max 5 MB · <span style={{color:'#10b981',fontWeight:600}}>Optional</span></div>
                  </div>
                </div>
                <div className="fg">
                  <label style={{textTransform:'none',fontSize:11}}>Udyam Registration Number <span style={{color:'#94a3b8'}}>(optional)</span></label>
                  <input className="fi" placeholder="UDYAM-XX-00-0000000" value={form.udyamNo} onChange={e=>setForm(f=>({...f,udyamNo:e.target.value.toUpperCase()}))} maxLength={19}/>
                </div>
                {form.udyamName?(
                  <div style={{background:'#f0fdf4',border:'1px solid #6ee7b7',borderRadius:8,padding:'8px 12px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                    <div style={{display:'flex',alignItems:'center',gap:8}}>
                      <span style={{fontSize:18}}>📎</span>
                      <div>
                        <div style={{fontSize:12,fontWeight:600,color:'#065f46'}}>{form.udyamName}</div>
                        <div style={{fontSize:10,color:'#10b981'}}>✅ Uploaded successfully</div>
                      </div>
                    </div>
                    <button className="btn btn-r btn-xs" onClick={()=>clearFile("udyamName","udyamB64","udyamFile")}>✕ Remove</button>
                  </div>
                ):(
                  <label style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8,background:'#fef9c3',border:'2px solid #fde68a',borderRadius:8,padding:'10px',cursor:'pointer',fontSize:13,fontWeight:600,color:'#92400e'}}>
                    <input type="file" accept="image/*,.pdf" style={{display:'none'}} onChange={e=>handleFileUpload("udyamFile","udyamName","udyamB64",e)}/>
                    📤 Choose File to Upload
                  </label>
                )}
              </div>

              {/* Document status summary */}
              <div style={{background:'#f8faff',borderRadius:10,padding:10,marginTop:12,fontSize:12}}>
                <div style={{fontWeight:600,marginBottom:6,color:'#1a1a2e'}}>Document Status:</div>
                <div style={{display:'flex',gap:6,flexWrap:'wrap'}}>
                  <span style={{padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:700,background:form.shopLicanceName?'#d1fae5':'#f1f5f9',color:form.shopLicenceName?'#065f46':'#94a3b8'}}>
                    {form.shopLicenceName?"✅":"⬜"} Shop Licence
                  </span>
                  <span style={{padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:700,background:form.udyamName?'#d1fae5':'#f1f5f9',color:form.udyamName?'#065f46':'#94a3b8'}}>
                    {form.udyamName?"✅":"⬜"} Udyam Aadhaar
                  </span>
                  <span style={{padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:700,background:'#fef9c3',color:'#92400e'}}>
                    ℹ️ Both Optional
                  </span>
                </div>
              </div>
            </>}

            {/* Error message */}
            {formErr&&<div className="alert al-r" style={{marginTop:10}}>⚠ {formErr}</div>}

            {/* Navigation buttons */}
            <div style={{display:'flex',gap:8,marginTop:12}}>
              {regTab>0&&<button className="btn btn-o" style={{flex:1}} onClick={()=>{setFormErr("");setRegTab(r=>r-1);}}>← Back</button>}
              {regTab<2
                ?<button className="btn btn-p" style={{flex:2}} onClick={handleNext}>Next → {partnerTabs[regTab+1]}</button>
                :<button className="btn btn-p" style={{flex:2}} onClick={handleSubmit}>
                  ✅ Complete Registration
                </button>
              }
            </div>
            <div style={{textAlign:'center',fontSize:11,color:'#94a3b8',marginTop:6}}>Step {regTab+1} of 3</div>
          </>}
        </>)}
      </div>
    </div>
  );
}

// ============================================================
// FORGOT PASSWORD — Full OTP Mobile Recovery Flow
// ============================================================
function ForgotPassword({t,findUserByMobile,resetPassword,onBack}){
  // step: "phone" → "otp" → "reveal" → "newpwd" → "done"
  const [step,setStep]=useState("phone");
  const [mobile,setMobile]=useState("");
  const [mobileErr,setMobileErr]=useState("");
  const [foundUser,setFoundUser]=useState(null);       // {role, user}
  const [generatedOTP,setGeneratedOTP]=useState("");
  const [otpDigits,setOtpDigits]=useState(["","","","","",""]);
  const [otpErr,setOtpErr]=useState("");
  const [timer,setTimer]=useState(30);
  const [canResend,setCanResend]=useState(false);
  const [newPwd,setNewPwd]=useState("");
  const [confPwd,setConfPwd]=useState("");
  const [showPwd,setShowPwd]=useState(false);
  const [pwdErr,setPwdErr]=useState("");
  const timerRef=useRef(null);
  const otpRefs=[useRef(),useRef(),useRef(),useRef(),useRef(),useRef()];

  // Generate a 6-digit OTP (simulated — in production call SMS API)
  const genOTP=()=>String(Math.floor(100000+Math.random()*900000));

  const startTimer=()=>{
    setTimer(30); setCanResend(false);
    clearInterval(timerRef.current);
    timerRef.current=setInterval(()=>{
      setTimer(p=>{if(p<=1){clearInterval(timerRef.current);setCanResend(true);return 0;}return p-1;});
    },1000);
  };

  useEffect(()=>()=>clearInterval(timerRef.current),[]);

  // STEP 1: verify mobile
  const handleSendOTP=()=>{
    setMobileErr("");
    if(!/^\d{10}$/.test(mobile)){setMobileErr("Enter valid 10-digit mobile number");return;}
    const result=findUserByMobile(mobile);
    if(!result){setMobileErr("No account found with this mobile number");return;}
    const otp=genOTP();
    setGeneratedOTP(otp);
    setFoundUser(result);
    // In production: call SMS gateway API here with `otp` to mobile
    console.log(`[WashNear OTP Simulation] OTP for ${mobile}: ${otp}`); // visible in dev console
    setStep("otp");
    startTimer();
  };

  // STEP 2: OTP input box handling
  const handleOtpChange=(idx,val)=>{
    if(!/^\d?$/.test(val))return;
    const next=[...otpDigits];
    next[idx]=val;
    setOtpDigits(next);
    setOtpErr("");
    if(val&&idx<5) otpRefs[idx+1].current?.focus();
    if(!val&&idx>0) otpRefs[idx-1].current?.focus();
  };

  const handleOtpKeyDown=(idx,e)=>{
    if(e.key==="Backspace"&&!otpDigits[idx]&&idx>0) otpRefs[idx-1].current?.focus();
    if(e.key==="ArrowLeft"&&idx>0) otpRefs[idx-1].current?.focus();
    if(e.key==="ArrowRight"&&idx<5) otpRefs[idx+1].current?.focus();
  };

  const handleVerifyOTP=()=>{
    const entered=otpDigits.join("");
    if(entered.length<6){setOtpErr("Please enter all 6 digits");return;}
    if(entered!==generatedOTP){setOtpErr("Incorrect OTP. Please try again.");setOtpDigits(["","","","","",""]);otpRefs[0].current?.focus();return;}
    setStep("reveal");
  };

  const handleResend=()=>{
    const otp=genOTP();
    setGeneratedOTP(otp);
    setOtpDigits(["","","","","",""]);
    setOtpErr("");
    console.log(`[WashNear OTP Resend] New OTP for ${mobile}: ${otp}`);
    startTimer();
    otpRefs[0].current?.focus();
  };

  // Password strength
  const pwdStrength=(pwd)=>{
    if(pwd.length===0)return{score:0,label:"",color:"#e2e8f0"};
    if(pwd.length<6)return{score:1,label:"Too short",color:"#ef4444"};
    if(pwd.length<8)return{score:2,label:"Weak",color:"#f97316"};
    if(/[A-Z]/.test(pwd)&&/\d/.test(pwd))return{score:4,label:"Strong 💪",color:"#10b981"};
    return{score:3,label:"Medium",color:"#f59e0b"};
  };
  const strength=pwdStrength(newPwd);

  const handleSetNewPassword=()=>{
    setPwdErr("");
    if(newPwd.length<6){setPwdErr("Password must be at least 6 characters");return;}
    if(newPwd!==confPwd){setPwdErr("Passwords do not match");return;}
    resetPassword(mobile,newPwd);
    setStep("done");
  };

  const ROLE_ICONS={customer:"👤",partner:"🧺",admin:"🛡️",delivery:"🚚"};
  const STEPS=["phone","otp","reveal","newpwd","done"];
  const stepIdx=STEPS.indexOf(step);

  return(
    <div className="auth-wrap">
      <div className="auth-card">
        {/* Header */}
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:20}}>
          {step!=="done"&&<button className="btn btn-o btn-xs" onClick={onBack} style={{flexShrink:0}}>← Back</button>}
          <div style={{flex:1,textAlign:'center'}}>
            <div style={{fontWeight:800,fontSize:17,color:'#1a1a2e'}}>🔐 Account Recovery</div>
            <div style={{fontSize:12,color:'#64748b',marginTop:2}}>Reset via Mobile OTP</div>
          </div>
        </div>

        {/* Progress stepper */}
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:4,marginBottom:22}}>
          {["Mobile","OTP","Verify","New Pwd","Done"].map((lbl,i)=>{
            const done=i<stepIdx; const active=i===stepIdx;
            return(
              <div key={lbl} style={{display:'flex',alignItems:'center',gap:4}}>
                <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:2}}>
                  <div style={{width:26,height:26,borderRadius:'50%',background:done?'#10b981':active?'#4f46e5':'#e2e8f0',color:done||active?'#fff':'#94a3b8',display:'flex',alignItems:'center',justifyContent:'center',fontSize:11,fontWeight:700,transition:'all .3s'}}>
                    {done?"✓":i+1}
                  </div>
                  <div style={{fontSize:9,color:active?'#4f46e5':done?'#10b981':'#94a3b8',fontWeight:600,whiteSpace:'nowrap'}}>{lbl}</div>
                </div>
                {i<4&&<div style={{width:18,height:2,background:done?'#10b981':'#e2e8f0',marginBottom:12,borderRadius:2,transition:'all .3s'}}></div>}
              </div>
            );
          })}
        </div>

        {/* STEP 1: Enter Mobile */}
        {step==="phone" && (
          <div>
            <div style={{textAlign:'center',marginBottom:18}}>
              <div style={{fontSize:40}}>📱</div>
              <div style={{fontWeight:700,fontSize:15,marginTop:8}}>Enter Registered Mobile Number</div>
              <div style={{fontSize:12,color:'#64748b',marginTop:4}}>We'll send a 6-digit OTP to verify your identity</div>
            </div>
            <div className="fg">
              <label>Mobile Number</label>
              <div className="otp-phone-box">
                <div className="otp-phone-pre">+91</div>
                <input className="otp-phone-input" type="tel" maxLength={10} placeholder="9XXXXXXXXX" value={mobile} onChange={e=>setMobile(e.target.value.replace(/\D/g,"").slice(0,10))} onKeyDown={e=>e.key==="Enter"&&handleSendOTP()}/>
              </div>
              {mobileErr&&<div style={{color:'#ef4444',fontSize:12,marginTop:5}}>⚠ {mobileErr}</div>}
            </div>
            <div className="alert al-b" style={{fontSize:12}}>
              ℹ️ Demo hint: Try mobile numbers from registered users.<br/>
              Customers: <b>9812345678</b> | Partners: <b>9876543210</b><br/>
              Admin: <b>9000000000</b> | Delivery: <b>9900112233</b>
            </div>
            <button className="btn btn-p" style={{width:"100%",marginTop:8}} onClick={handleSendOTP}>
              📤 Send OTP via SMS
            </button>
          </div>
        )}

        {/* STEP 2: Enter OTP */}
        {step==="otp" && (
          <div>
            <div style={{textAlign:'center',marginBottom:16}}>
              <div style={{fontSize:40}}>🔢</div>
              <div style={{fontWeight:700,fontSize:15,marginTop:8}}>Enter 6-Digit OTP</div>
              <div style={{fontSize:12,color:'#64748b',marginTop:4}}>OTP sent to +91 {mobile.slice(0,4)}XXXXXX{mobile.slice(-2)}</div>
            </div>
            {/* Simulated OTP hint box */}
            <div style={{background:'linear-gradient(135deg,#fef3c7,#fffbeb)',border:'2px dashed #f59e0b',borderRadius:12,padding:12,marginBottom:14,textAlign:'center'}}>
              <div style={{fontSize:11,color:'#92400e',fontWeight:600}}>🧪 Demo Mode — OTP Simulator</div>
              <div style={{fontSize:11,color:'#64748b',marginTop:4}}>In production, SMS is delivered via gateway.<br/>For this demo, check browser console (F12) or use:</div>
              <div style={{fontSize:22,fontWeight:900,color:'#4f46e5',letterSpacing:6,marginTop:8}}>{generatedOTP}</div>
            </div>
            <div className="otp-wrap">
              {otpDigits.map((d,i)=>(
                <input key={i} ref={otpRefs[i]} className={`otp-box${d?" filled":""}`} type="tel" maxLength={1} value={d}
                  onChange={e=>handleOtpChange(i,e.target.value)}
                  onKeyDown={e=>handleOtpKeyDown(i,e)}
                  onFocus={e=>e.target.select()}/>
              ))}
            </div>
            {otpErr&&<div style={{color:'#ef4444',fontSize:12,textAlign:'center',marginBottom:8}}>⚠ {otpErr}</div>}
            <div className="otp-timer">
              {canResend
                ? <span style={{color:'#4f46e5',fontWeight:700,cursor:'pointer'}} onClick={handleResend}>🔄 Resend OTP</span>
                : <>Resend OTP in <b>{timer}s</b></>
              }
            </div>
            <button className="btn btn-p" style={{width:"100%",marginTop:14}} onClick={handleVerifyOTP} disabled={otpDigits.join("").length<6}>
              ✅ Verify OTP
            </button>
          </div>
        )}

        {/* STEP 3: Reveal account info */}
        {step==="reveal" && foundUser && (
          <div>
            <div style={{textAlign:'center',marginBottom:16}}>
              <div style={{fontSize:46}}>{ROLE_ICONS[foundUser.role]||"👤"}</div>
              <div style={{fontSize:22,marginTop:4}}>✅</div>
              <div style={{fontWeight:700,fontSize:15,color:'#10b981'}}>Identity Verified!</div>
            </div>
            <div style={{background:'#f0fdf4',border:'2px solid #6ee7b7',borderRadius:14,padding:16,marginBottom:16}}>
              <div style={{fontWeight:700,fontSize:13,color:'#065f46',marginBottom:10}}>Your Account Details</div>
              {[
                ["Role", foundUser.role.charAt(0).toUpperCase()+foundUser.role.slice(1)],
                ["Name", foundUser.user.name],
                ["Email / User ID", foundUser.user.email],
                ["Mobile", mobile],
              ].map(([k,v])=>(
                <div key={k} style={{display:'flex',justifyContent:'space-between',padding:'6px 0',borderBottom:'1px solid #bbf7d0',fontSize:13}}>
                  <span style={{color:'#064e3b'}}>{k}</span>
                  <span style={{fontWeight:700,color:'#065f46',maxWidth:'60%',textAlign:'right',wordBreak:'break-all'}}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{display:'flex',gap:10}}>
              <button className="btn btn-o" style={{flex:1}} onClick={onBack}>← Login with Email</button>
              <button className="btn btn-p" style={{flex:1}} onClick={()=>setStep("newpwd")}>🔑 Reset Password</button>
            </div>
          </div>
        )}

        {/* STEP 4: Set new password */}
        {step==="newpwd" && (
          <div>
            <div style={{textAlign:'center',marginBottom:16}}>
              <div style={{fontSize:40}}>🔑</div>
              <div style={{fontWeight:700,fontSize:15,marginTop:8}}>Set New Password</div>
              <div style={{fontSize:12,color:'#64748b',marginTop:4}}>Choose a strong password for your account</div>
            </div>
            <div className="fg">
              <label>New Password</label>
              <div style={{position:'relative'}}>
                <input className="fi" type={showPwd?"text":"password"} placeholder="Min. 6 characters" value={newPwd} onChange={e=>setNewPwd(e.target.value)} style={{paddingRight:44}}/>
                <button onClick={()=>setShowPwd(p=>!p)} style={{position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',fontSize:16}}>{showPwd?"🙈":"👁"}</button>
              </div>
              {newPwd.length>0&&(
                <>
                  <div className="new-pwd-strength" style={{width:`${strength.score*25}%`,background:strength.color}}></div>
                  <div style={{fontSize:11,color:strength.color,fontWeight:600,marginTop:2}}>{strength.label}</div>
                </>
              )}
            </div>
            <div className="fg">
              <label>Confirm Password</label>
              <input className="fi" type={showPwd?"text":"password"} placeholder="Repeat password" value={confPwd} onChange={e=>setConfPwd(e.target.value)}/>
              {confPwd.length>0&&newPwd!==confPwd&&<div style={{color:'#ef4444',fontSize:12,marginTop:3}}>⚠ Passwords do not match</div>}
              {confPwd.length>0&&newPwd===confPwd&&<div style={{color:'#10b981',fontSize:12,marginTop:3}}>✅ Passwords match</div>}
            </div>
            {pwdErr&&<div className="alert al-r">{pwdErr}</div>}
            <div style={{background:'#f8faff',borderRadius:10,padding:10,fontSize:12,color:'#64748b',marginBottom:12}}>
              💡 Tips: Use 8+ characters, mix uppercase, numbers & symbols for a strong password
            </div>
            <button className="btn btn-p" style={{width:"100%"}} onClick={handleSetNewPassword} disabled={newPwd.length<6||newPwd!==confPwd}>
              🔒 Set New Password
            </button>
          </div>
        )}

        {/* STEP 5: Done */}
        {step==="done" && (
          <div style={{textAlign:'center',padding:'20px 0'}}>
            <div style={{fontSize:64}}>🎉</div>
            <div style={{fontWeight:800,fontSize:20,color:'#10b981',marginTop:10}}>Password Reset!</div>
            <div style={{fontSize:13,color:'#64748b',marginTop:8,lineHeight:1.6}}>
              Your password has been successfully updated.<br/>
              You can now login with your new password.
            </div>
            <div style={{background:'#f0fdf4',border:'2px solid #6ee7b7',borderRadius:12,padding:14,marginTop:16,textAlign:'left'}}>
              <div style={{fontSize:12,color:'#065f46'}}>
                <div>✅ Account: <b>{foundUser?.user?.name}</b></div>
                <div style={{marginTop:4}}>✅ Role: <b>{foundUser?.role}</b></div>
                <div style={{marginTop:4}}>✅ Email: <b>{foundUser?.user?.email}</b></div>
              </div>
            </div>
            <button className="btn btn-p" style={{width:"100%",marginTop:16}} onClick={onBack}>
              🚀 Go to Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// CUSTOMER APP
// ============================================================
function CustomerApp({t,user,partners,orders,placeOrder,customers,showToast}){
  const [tab,setTab]=useState("home");
  const [selPartner,setSelPartner]=useState(null);
  const [trackOrder,setTrackOrder]=useState(null);
  const [invoiceOrder,setInvoiceOrder]=useState(null);

  const nearby=partners.filter(p=>getDistanceKm(user.lat||21.147,user.lng||79.088,p.lat,p.lng)<=2)
    .map(p=>({...p,distKm:getDistanceKm(user.lat||21.147,user.lng||79.088,p.lat,p.lng)}))
    .sort((a,b)=>a.distKm-b.distKm);

  return(
    <div className="pb">
      {tab==="home" && <CustHome t={t} user={user} nearby={nearby} onSelect={p=>{setSelPartner(p);setTab("order");}}/>}
      {tab==="order" && selPartner && <OrderForm t={t} partner={selPartner} customer={user} placeOrder={(d)=>{const o=placeOrder(d);setInvoiceOrder(o);setTab("invoice");}} onBack={()=>setTab("home")}/>}
      {tab==="invoice" && invoiceOrder && <InvoiceScreen t={t} order={invoiceOrder} customer={user} partners={partners} onBack={()=>setTab("orders")}/>}
      {tab==="orders" && <CustOrders t={t} orders={orders} partners={partners} onTrack={o=>{setTrackOrder(o);setTab("track");}} onInvoice={o=>setInvoiceOrder(o)}/>}
      {tab==="track" && trackOrder && <TrackScreen t={t} order={trackOrder} partners={partners} onBack={()=>setTab("orders")}/>}
      {tab==="profile" && <CustProfile t={t} user={user}/>}
      <BNav t={t} tab={tab} setTab={setTab} type="customer"/>
    </div>
  );
}

function CustHome({t,user,nearby,onSelect}){
  const [search,setSearch]=useState("");
  const filtered=nearby.filter(p=>pName(p).toLowerCase().includes(search.toLowerCase())||p.address.toLowerCase().includes(search.toLowerCase()));
  return(
    <>
      <div className="hero">
        <h1>{t.hero1} <span>{t.hero2}</span></h1>
        <p>{t.hero3}</p>
        <div className="hero-search">
          <input placeholder={t.searchLaundry} value={search} onChange={e=>setSearch(e.target.value)}/>
          <button>🔍</button>
        </div>
      </div>
      <div className="sec">
        <div className="sec-title">🧺 {t.nearby} <span className="badge bg-b">{filtered.length} {t.within2km}</span></div>
        {filtered.length===0 && <div className="card" style={{textAlign:'center',color:'#94a3b8',padding:36}}>{t.noNearby}</div>}
        <div className="g2">
          {filtered.map(p=>(
            <div key={p.id} style={{position:'relative'}} onClick={()=>onSelect(p)}>
              <div className="pc">
                <div className="pc-img">{p.photo?<img src={p.photo} alt={pName(p)} style={{width:'100%',height:'100%',objectFit:'cover'}}/>:<span>🧺</span>}</div>
                <div className="dist-chip">📍{p.distKm.toFixed(2)}km</div>
                <div className="pc-body">
                  <div style={{fontWeight:700,fontSize:14}}>{pName(p)}</div>
                  <div style={{fontSize:11,color:'#64748b'}}>📍{p.address}</div>
                  <div style={{display:'flex',flexWrap:'wrap',gap:4,marginTop:6}}>
                    {p.services.map(s=><span key={s} className="badge bg-b" style={{fontSize:10}}>{t[s]}</span>)}
                  </div>
                  <div style={{marginTop:8,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                    <span style={{fontSize:11,color:'#10b981',fontWeight:700}}>⏱ 48 hrs</span>
                    <button className="btn btn-p btn-sm">{t.newOrder}</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <PricingInfo t={t}/>
      </div>
    </>
  );
}

function PricingInfo({t}){
  return(
    <div className="card" style={{marginTop:16}}>
      <div style={{fontWeight:700,marginBottom:10,fontSize:14}}>💰 Pricing Guide</div>
      <div className="g2">
        <div>
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:12}}>
            <thead><tr style={{background:'#4f46e5',color:'#fff'}}><th style={{padding:'6px 8px',textAlign:'left'}}>Service</th><th style={{padding:'6px 8px'}}>₹/item</th></tr></thead>
            <tbody>
              {[["👕 Wash",7],["👔 Iron",7],["🎨 Colour",40],["🧥 Dry Clean",50]].map(([s,p])=>(
                <tr key={s}><td style={{padding:'5px 8px',borderBottom:'1px solid #f1f5f9'}}>{s}</td><td style={{padding:'5px 8px',textAlign:'center',fontWeight:600,borderBottom:'1px solid #f1f5f9'}}>₹{p}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:12}}>
            <thead><tr style={{background:'#0891b2',color:'#fff'}}><th style={{padding:'6px 8px',textAlign:'left'}}>Distance</th><th style={{padding:'6px 8px'}}>Charge</th></tr></thead>
            <tbody>
              {[["0.5 km","₹10"],["1 km","₹20"],["1.5 km","₹30"],["2 km","₹40"]].map(([d,c])=>(
                <tr key={d}><td style={{padding:'5px 8px',borderBottom:'1px solid #f1f5f9'}}>{d}</td><td style={{padding:'5px 8px',textAlign:'center',fontWeight:600,borderBottom:'1px solid #f1f5f9'}}>{c}</td></tr>
              ))}
            </tbody>
          </table>
          <div style={{fontSize:11,color:'#64748b',marginTop:6}}>📦 Pickup: ₹3/item · Items 15+: +₹15, 20+: +₹30, 25+: +₹45</div>
        </div>
      </div>
    </div>
  );
}

function OrderForm({t,partner,customer,placeOrder,onBack}){
  const [services,setServices]=useState([]);
  const [items,setItems]=useState(10);
  const [pickup,setPickup]=useState(false);
  const dist=getDistanceKm(customer.lat||21.147,customer.lng||79.088,partner.lat,partner.lng);
  const kmSlot=getNearestKmSlot(dist);
  const p=calcOrderAmount(services,items,pickup,kmSlot);

  return(
    <div className="sec">
      <button className="btn btn-o btn-sm" onClick={onBack}>← Back</button>
      <div className="card" style={{marginTop:14}}>
        <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:14}}>
          {partner.photo&&<img src={partner.photo} style={{width:46,height:46,borderRadius:10,objectFit:'cover'}}/>}
          <div><div style={{fontWeight:700}}>{pName(partner)}</div><div style={{fontSize:12,color:'#64748b'}}>📍{partner.address} · {dist.toFixed(2)}km</div></div>
        </div>
        <hr className="dv"/>
        <div className="fg"><label>{t.selectService}</label>
          <div style={{display:'flex',flexWrap:'wrap',gap:7,marginTop:4}}>
            {partner.services.map(s=>(
              <button key={s} className={`sc${services.includes(s)?" sel":""}`} onClick={()=>setServices(p=>p.includes(s)?p.filter(x=>x!==s):[...p,s])}>
                {t[s]} ₹{SERVICE_PRICES[s]}
              </button>
            ))}
          </div>
        </div>
        <div className="fg"><label>{t.items}</label>
          <select className="fs" value={items} onChange={e=>setItems(Number(e.target.value))}>
            {[10,15,20,25].map(n=><option key={n} value={n}>{n} items</option>)}
          </select>
        </div>
        <div className="fg">
          <label style={{display:'flex',alignItems:'center',gap:8,cursor:'pointer'}}>
            <input type="checkbox" checked={pickup} onChange={e=>setPickup(e.target.checked)} style={{width:15,height:15}}/>
            {t.pickup} (+₹{PICKUP_CHARGE_PER_ITEM}/item)
          </label>
        </div>
        <hr className="dv"/>
        <div style={{background:'#f8faff',borderRadius:10,padding:12,fontSize:13}}>
          <div style={{display:'flex',justifyContent:'space-between',marginBottom:5}}><span>Service ({services.length}svc × {items})</span><span>₹{p.svcTotal}</span></div>
          <div style={{display:'flex',justifyContent:'space-between',marginBottom:5}}><span>Delivery ({kmSlot}km)</span><span>₹{p.delCharge}</span></div>
          {p.itemCharge>0&&<div style={{display:'flex',justifyContent:'space-between',marginBottom:5}}><span>Item surcharge</span><span>₹{p.itemCharge}</span></div>}
          {pickup&&<div style={{display:'flex',justifyContent:'space-between',marginBottom:5}}><span>Pickup</span><span>₹{p.pkpCharge}</span></div>}
          <hr className="dv"/>
          <div style={{display:'flex',justifyContent:'space-between',fontWeight:700,fontSize:15}}><span>{t.totalAmount}</span><span style={{color:'#4f46e5'}}>₹{p.total}</span></div>
          <div style={{fontSize:11,color:'#64748b',marginTop:3}}>Admin fee: ₹{calcAdminFee(p.total)} · {t.deliveryTime}</div>
        </div>
        <div className="cod-banner" style={{marginTop:10}}>💵 Cash on Delivery · Pay ₹{p.total} on receipt</div>
        <button className="btn btn-p" style={{width:'100%',marginTop:12}} onClick={()=>placeOrder({customerId:customer.id,partnerId:partner.id,services,items,pickup,deliveryKm:kmSlot,amount:p.total})} disabled={services.length===0}>
          {t.placeOrder}
        </button>
      </div>
    </div>
  );
}

// ============================================================
// INVOICE SCREEN
// ============================================================
function InvoiceScreen({t,order,customer,partners,onBack}){
  const partner=partners.find(p=>p.id===order.partnerId);
  const invText=generateInvoiceText(order,customer,partner);
  const [copied,setCopied]=useState(false);

  const handleCopy=()=>{
    if(navigator.clipboard){
      navigator.clipboard.writeText(invText).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2500);});
    }
  };

  return(
    <div className="sec">
      <button className="btn btn-o btn-sm" onClick={onBack}>← {t.orders}</button>
      <div className="card" style={{marginTop:14}}>
        <div style={{fontWeight:700,fontSize:16,marginBottom:10}}>🧾 {t.invoice} — INV-{order.id}</div>
        <div className="al-g alert" style={{marginBottom:12}}>✅ Order placed! Use the buttons below to save your invoice.</div>

        {/* Action buttons row */}
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginBottom:14}}>
          <button className="btn btn-p btn-sm" style={{display:'flex',alignItems:'center',justifyContent:'center',gap:6}}
            onClick={()=>printInvoiceHTML(order,customer,partner)}>
            🖨️ Open PDF Invoice
          </button>
          <button className="btn btn-o btn-sm" style={{display:'flex',alignItems:'center',justifyContent:'center',gap:6}}
            onClick={()=>downloadInvoice(invText,order.id)}>
            ⬇️ Download .txt
          </button>
          <button className="btn btn-sm" style={{background:'#f0fdf4',border:'2px solid #6ee7b7',color:'#065f46',display:'flex',alignItems:'center',justifyContent:'center',gap:6}}
            onClick={handleCopy}>
            {copied?"✅ Copied!":"📋 Copy Text"}
          </button>
          <div style={{background:'#fef3c7',border:'2px solid #f59e0b',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:700,color:'#92400e',padding:'6px 10px'}}>
            💵 COD: ₹{order.amount}
          </div>
        </div>

        <div style={{background:'#eef2ff',border:'1px solid #c7d2fe',borderRadius:8,padding:'8px 12px',fontSize:11,color:'#3730a3',marginBottom:12}}>
          💡 Tip: Click <b>"Open PDF Invoice"</b> → then press <b>Ctrl+P</b> (or ⌘+P) to save as PDF
        </div>

        {/* Text preview */}
        <pre className="inv-pre">{invText}</pre>
      </div>
    </div>
  );
}

function CustOrders({t,orders,partners,onTrack,onInvoice}){
  const [selInv,setSelInv]=useState(null);
  const sortedOrders=[...orders].reverse();
  return(
    <div className="sec">
      <div className="sec-title">📦 {t.orders}</div>
      {orders.length===0&&<div className="card" style={{textAlign:'center',color:'#94a3b8',padding:36}}>No orders yet</div>}
      {sortedOrders.map(o=>{
        const p=partners.find(x=>x.id===o.partnerId);
        const bc=o.status==="delivered"?"bg-g":o.status.includes("Delivery")||o.status==="outForDelivery"?"bg-o":"bg-b";
        return(
          <div key={o.id} style={{background:'#fff',borderRadius:12,padding:14,marginBottom:10,boxShadow:'0 2px 12px rgba(79,70,229,.07)',border:'1px solid #e2e8f0'}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
              <div style={{fontWeight:700,fontSize:13}}>#{o.id}</div>
              <span className={`badge ${bc}`}>{t[o.status]||o.status}</span>
            </div>
            <div style={{fontSize:12,color:'#64748b',marginBottom:6}}>{pName(p)} · {o.date} · {o.items} items</div>
            <div style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}>
              <span style={{fontWeight:700,color:'#4f46e5'}}>₹{o.amount}</span>
              <button className="btn btn-o btn-xs" onClick={()=>onTrack(o)}>📍Track</button>
              <button className="btn btn-p btn-xs" onClick={()=>setSelInv(o)}>🧾 Invoice</button>
            </div>
          </div>
        );
      })}
      {selInv&&(
        <div className="ov" onClick={()=>setSelInv(null)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:10}}>
              <span style={{fontWeight:700}}>🧾 Invoice #{selInv.id}</span>
              <button className="btn btn-xs btn-r" onClick={()=>setSelInv(null)}>✕</button>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:6,marginBottom:10}}>
              <button className="btn btn-p btn-xs" onClick={()=>printInvoiceHTML(selInv,null,partners.find(p=>p.id===selInv.partnerId))}>🖨️ PDF Invoice</button>
              <button className="btn btn-o btn-xs" onClick={()=>{const txt=generateInvoiceText(selInv,null,partners.find(p=>p.id===selInv.partnerId));downloadInvoice(txt,selInv.id);}}>⬇️ Download .txt</button>
            </div>
            <div style={{background:'#eef2ff',borderRadius:6,padding:'6px 10px',fontSize:11,color:'#3730a3',marginBottom:8}}>💡 PDF Invoice → Ctrl+P to save as PDF</div>
            <pre className="inv-pre" style={{fontSize:11}}>{generateInvoiceText(selInv,null,partners.find(p=>p.id===selInv.partnerId))}</pre>
          </div>
        </div>
      )}
    </div>
  );
}

function TrackScreen({t,order,partners,onBack}){
  const partner=partners.find(p=>p.id===order.partnerId);
  const curIdx=ORDER_STATUSES.indexOf(order.status);
  const elapsed=Date.now()-order.placedAt;
  const prog=Math.min(100,Math.round((elapsed/(48*3600000))*100));
  const hl=hoursLeft(order.placedAt);
  return(
    <div className="sec">
      <button className="btn btn-o btn-sm" onClick={onBack}>← Back</button>
      <div className="card" style={{marginTop:14}}>
        <div style={{fontWeight:700,fontSize:15,marginBottom:4}}>#{order.id}</div>
        <div style={{fontSize:12,color:'#64748b',marginBottom:10}}>🏪{pName(partner)} · 📦{order.items} items</div>
        <div className="cod-banner" style={{marginBottom:14}}>⏱ {hl} {t.hours} remaining · {t.deliveryTime}</div>
        <div className="tl-bar"><div className="tl-fill" style={{width:`${prog}%`}}></div></div>
        <div style={{display:'flex',justifyContent:'space-between',fontSize:11,color:'#64748b',marginBottom:14}}><span>Placed</span><span>{prog}%</span><span>Delivered</span></div>
        <div>
          {ORDER_STATUSES.map((s,i)=>{
            const done=i<=curIdx;
            const active=i===curIdx;
            return(
              <div key={s} className="trk-step">
                {i<ORDER_STATUSES.length-1&&<div className="trk-line" style={{background:done?STATUS_COLORS[s]:'#e2e8f0'}}></div>}
                <div className="trk-dot" style={{background:done?STATUS_COLORS[s]:'#cbd5e1'}}>{done?"✓":i+1}</div>
                <div>
                  <div style={{fontSize:13,fontWeight:600,color:done?'#1a1a2e':'#94a3b8'}}>{t[s]||s}</div>
                  {active&&<div style={{fontSize:11,color:'#4f46e5'}}>← Current</div>}
                </div>
              </div>
            );
          })}
        </div>
        <div className="map-ph" style={{marginTop:14}}>
          <span style={{fontSize:28}}>🗺️</span>
          <div style={{fontWeight:600,fontSize:13}}>Live Map</div>
          <div style={{fontSize:11,color:'#64748b'}}>Partner: {partner?.lat?.toFixed(4)}, {partner?.lng?.toFixed(4)}</div>
          <div style={{fontSize:11,color:'#818cf8'}}>Connect Google Maps API for live tracking</div>
        </div>
      </div>
    </div>
  );
}

function CustProfile({t,user}){
  return(
    <div className="sec">
      <div className="card">
        <div style={{textAlign:'center',marginBottom:14}}>
          <div style={{width:64,height:64,borderRadius:'50%',background:'linear-gradient(135deg,#4f46e5,#7c3aed)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:26,margin:'0 auto'}}>👤</div>
          <div style={{fontWeight:700,fontSize:17,marginTop:8}}>{user.name}</div>
          <div style={{color:'#64748b',fontSize:13}}>{user.email}</div>
        </div>
        <hr className="dv"/>
        {[["Contact",user.contact],["Address",user.address],["Pincode",user.pincode],["Latitude",user.lat],["Longitude",user.lng]].map(([l,v])=>(
          <div key={l} style={{display:'flex',justifyContent:'space-between',padding:'7px 0',borderBottom:'1px solid #f1f5f9',fontSize:13}}>
            <span style={{color:'#64748b'}}>{l}</span><span style={{fontWeight:600}}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// PARTNER APP — FIFO Queue + Reminders
// ============================================================
function PartnerApp({t,user,orders,updateStatus,customers,showToast}){
  const [tab,setTab]=useState("dashboard");
  const pending=orders.filter(o=>o.status!=="delivered").sort((a,b)=>a.placedAt-b.placedAt); // FIFO sort
  const completed=orders.filter(o=>o.status==="delivered");

  return(
    <div className="pb">
      {tab==="dashboard" && <PartnerDash t={t} user={user} pending={pending} completed={completed} orders={orders} updateStatus={updateStatus} customers={customers} showToast={showToast}/>}
      {tab==="queue" && <FIFOQueue t={t} pending={pending} updateStatus={updateStatus} customers={customers} showToast={showToast}/>}
      {tab==="orders" && <PartnerOrders t={t} pending={pending} completed={completed} updateStatus={updateStatus}/>}
      {tab==="profile" && <PartnerProfile t={t} user={user}/>}
      <BNav t={t} tab={tab} setTab={setTab} type="partner"/>
    </div>
  );
}

function PartnerDash({t,user,pending,completed,orders,updateStatus,customers,showToast}){
  const totalRevenue=completed.reduce((a,o)=>a+o.amount,0);
  const freeLeft=Math.max(0,FREE_ORDERS_LIMIT-completed.length);
  const overdueOrders=pending.filter(o=>hoursLeft(o.placedAt)===0);
  return(
    <div className="sec">
      <div style={{background:'linear-gradient(135deg,#4f46e5,#6d28d9)',borderRadius:16,padding:18,color:'#fff',marginBottom:16}}>
        <div style={{fontWeight:700,fontSize:17}}>👋 {t.welcomeBack}, {user.name}</div>
        <div style={{fontSize:12,opacity:.8,marginTop:3}}>📍{user.address} · {user.pincode}</div>
        <div className="g3" style={{marginTop:12}}>
          {[[pending.length,"Pending"],[completed.length,"Done"],["₹"+totalRevenue,"Revenue"]].map(([v,l])=>(
            <div key={l} style={{background:'rgba(255,255,255,.15)',borderRadius:10,padding:'8px 10px',textAlign:'center'}}>
              <div style={{fontSize:20,fontWeight:900}}>{v}</div>
              <div style={{fontSize:10}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      {overdueOrders.length>0&&<div className="alert al-r">🚨 {overdueOrders.length} order(s) OVERDUE! Check FIFO queue immediately.</div>}
      {freeLeft>0&&<div className="alert al-g">🎉 Free orders remaining: {freeLeft}/{FREE_ORDERS_LIMIT}</div>}
      {completed.length>FREE_ORDERS_LIMIT&&<div className="alert al-b">Admin fee active: 5% per order from order #{FREE_ORDERS_LIMIT+1} onwards</div>}
      <div className="sec-title">📋 Next Tasks (FIFO)</div>
      {pending.slice(0,3).map((o,i)=>{
        const hl=hoursLeft(o.placedAt);
        const isOverdue=hl===0;
        const isWarn=hl<=6&&hl>0;
        const nextStatus=ORDER_STATUSES[ORDER_STATUSES.indexOf(o.status)+1];
        return(
          <div key={o.id} className={`fifo-row${isOverdue?" urgent":isWarn?" warn":""}`}>
            <div className={`fifo-badge${isOverdue?" red":""}`}>#{i+1} {isOverdue?"OVERDUE":isWarn?"URGENT":"In Queue"}</div>
            <div style={{marginTop:8,display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:8}}>
              <div>
                <div style={{fontWeight:700,fontSize:13}}>{o.id}</div>
                <div style={{fontSize:11,color:'#64748b'}}>{o.items} items · {o.services?.join(', ')}</div>
                <div style={{fontSize:11,fontWeight:700,color:isOverdue?'#ef4444':isWarn?'#f59e0b':'#4f46e5',marginTop:2}}>
                  {isOverdue?"⚠ "+t.overdue:`⏱ ${hl}h left`}
                </div>
              </div>
              <div style={{display:'flex',gap:6,alignItems:'center'}}>
                <button className="btn btn-xs" style={{background:'#fef3c7',color:'#92400e',border:'none'}} onClick={()=>showToast("Reminder sent to partner! ✉️","o")}>🔔</button>
                {nextStatus&&<button className="btn btn-g btn-xs" onClick={()=>updateStatus(o.id,nextStatus)}>→ {t[nextStatus]?.split(" ")[0]}</button>}
              </div>
            </div>
            <div className="tl-bar" style={{marginTop:8}}><div className="tl-fill" style={{width:`${Math.min(100,100-Math.round((hoursLeft(o.placedAt)/48)*100))}%`}}></div></div>
          </div>
        );
      })}
      {pending.length>3&&<div style={{textAlign:'center',fontSize:13,color:'#64748b',marginTop:4}}>+{pending.length-3} more in queue</div>}
    </div>
  );
}

function FIFOQueue({t,pending,updateStatus,showToast}){
  return(
    <div className="sec">
      <div className="sec-title">📋 {t.fifoQueue} <span className="badge bg-p">{pending.length} orders</span></div>
      <div className="alert al-b">Orders processed First-In-First-Out · 48hr deadline per order</div>
      {pending.length===0&&<div className="card" style={{textAlign:'center',color:'#94a3b8',padding:36}}>All caught up! 🎉</div>}
      {pending.map((o,i)=>{
        const hl=hoursLeft(o.placedAt);
        const isOverdue=hl===0;
        const isWarn=hl<=6&&hl>0;
        const nextStatus=ORDER_STATUSES[ORDER_STATUSES.indexOf(o.status)+1];
        const prog=Math.min(100,100-Math.round((hl/48)*100));
        return(
          <div key={o.id} className={`fifo-row${isOverdue?" urgent":isWarn?" warn":""}`} style={{marginBottom:10}}>
            <div className={`fifo-badge${isOverdue?" red":""}`}>Queue #{i+1} · {isOverdue?t.overdue:isWarn?"URGENT":"Active"}</div>
            <div style={{marginTop:10}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:4}}>
                <span style={{fontWeight:700,fontSize:14}}>{o.id}</span>
                <span className={`badge ${o.status==="delivered"?"bg-g":"bg-b"}`}>{t[o.status]||o.status}</span>
              </div>
              <div style={{fontSize:12,color:'#64748b'}}>{o.items} items · {o.services?.join(', ')} · ₹{o.amount}</div>
              <div style={{fontSize:12,color:'#64748b'}}>Placed: {formatDate(o.placedAt)}</div>
              <div className="tl-bar" style={{marginTop:8}}><div className="tl-fill" style={{width:`${prog}%`}}></div></div>
              <div style={{display:'flex',justifyContent:'space-between',fontSize:11,marginTop:2}}>
                <span style={{color:isOverdue?'#ef4444':isWarn?'#f59e0b':'#4f46e5',fontWeight:700}}>
                  {isOverdue?"⚠ OVERDUE":`⏱ ${hl} hrs remaining`}
                </span>
                <span style={{color:'#64748b'}}>Deadline: {new Date(o.placedAt+48*3600000).toLocaleString('en-IN',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'})}</span>
              </div>
              <div style={{display:'flex',gap:8,marginTop:10,flexWrap:'wrap'}}>
                <button className="btn btn-xs" style={{background:'#fef3c7',color:'#92400e',border:'1px solid #fcd34d'}} onClick={()=>showToast(`🔔 Reminder sent for ${o.id}`,"o")}>🔔 Remind</button>
                {nextStatus&&<button className="btn btn-g btn-xs" onClick={()=>updateStatus(o.id,nextStatus)}>✓ Mark: {t[nextStatus]||nextStatus}</button>}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function PartnerOrders({t,pending,completed,updateStatus}){
  const [tab,setTab]=useState("pending");
  const list=tab==="pending"?pending:completed;
  return(
    <div className="sec">
      <div className="tabs">
        <button className={`tab${tab==="pending"?" active":""}`} onClick={()=>setTab("pending")}>{t.pending} ({pending.length})</button>
        <button className={`tab${tab==="completed"?" active":""}`} onClick={()=>setTab("completed")}>{t.completed} ({completed.length})</button>
      </div>
      {list.map(o=>{
        const next=ORDER_STATUSES[ORDER_STATUSES.indexOf(o.status)+1];
        return(
          <div key={o.id} className="card" style={{marginBottom:10}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
              <span style={{fontWeight:700}}>{o.id}</span>
              <span className={`badge ${o.status==="delivered"?"bg-g":"bg-b"}`}>{t[o.status]||o.status}</span>
            </div>
            <div style={{fontSize:12,color:'#64748b'}}>{o.items} items · {o.services?.join(', ')} · {o.date}</div>
            <div style={{fontWeight:700,color:'#4f46e5',marginTop:4}}>₹{o.amount}</div>
            {next&&tab==="pending"&&<button className="btn btn-p btn-sm" style={{marginTop:8}} onClick={()=>updateStatus(o.id,next)}>→ {t[next]||next}</button>}
          </div>
        );
      })}
    </div>
  );
}

function PartnerProfile({t,user}){
  return(
    <div className="sec">
      {/* Business Identity Card */}
      <div style={{background:'linear-gradient(135deg,#4f46e5,#6d28d9)',borderRadius:16,padding:20,color:'#fff',marginBottom:14,textAlign:'center'}}>
        {user.photo
          ?<img src={user.photo} style={{width:76,height:76,borderRadius:16,objectFit:'cover',margin:'0 auto',display:'block',border:'3px solid rgba(255,255,255,.4)'}}/>
          :<div style={{width:76,height:76,borderRadius:16,background:'rgba(255,255,255,.2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:30,margin:'0 auto'}}>🧺</div>}
        {user.businessName&&(
          <div style={{fontWeight:900,fontSize:18,marginTop:10,fontFamily:'Nunito,sans-serif',color:'#fde68a'}}>{user.businessName}</div>
        )}
        <div style={{fontWeight:600,fontSize:14,marginTop:user.businessName?2:10,opacity:.9}}>{user.name}</div>
        <div style={{fontSize:12,opacity:.7,marginTop:2}}>{user.email}</div>
        {user.businessType&&<div style={{display:'inline-block',background:'rgba(255,255,255,.15)',borderRadius:20,padding:'3px 12px',fontSize:11,fontWeight:600,marginTop:8,textTransform:'capitalize'}}>{user.businessType.replace('_',' ')}</div>}
      </div>

      {/* Contact & Location */}
      <div className="card" style={{marginBottom:12}}>
        <div style={{fontSize:11,fontWeight:700,color:'#4f46e5',marginBottom:10,letterSpacing:.5}}>📋 CONTACT & LOCATION</div>
        {[["Contact",user.contact],["Address",user.address],["Pincode",user.pincode],["Lat / Lng",`${user.lat||"—"}, ${user.lng||"—"}`]].map(([l,v])=>(
          <div key={l} style={{display:'flex',justifyContent:'space-between',padding:'7px 0',borderBottom:'1px solid #f1f5f9',fontSize:13}}>
            <span style={{color:'#64748b'}}>{l}</span><span style={{fontWeight:600,textAlign:'right',maxWidth:'60%',wordBreak:'break-all'}}>{v||"—"}</span>
          </div>
        ))}
      </div>

      {/* Business Details */}
      {(user.businessName||user.gstNo||user.yearEst)&&(
        <div className="card" style={{marginBottom:12}}>
          <div style={{fontSize:11,fontWeight:700,color:'#4f46e5',marginBottom:10,letterSpacing:.5}}>🏪 BUSINESS DETAILS</div>
          {user.businessName&&<div style={{display:'flex',justifyContent:'space-between',padding:'7px 0',borderBottom:'1px solid #f1f5f9',fontSize:13}}><span style={{color:'#64748b'}}>Business Name</span><span style={{fontWeight:700,color:'#4f46e5'}}>{user.businessName}</span></div>}
          {user.businessType&&<div style={{display:'flex',justifyContent:'space-between',padding:'7px 0',borderBottom:'1px solid #f1f5f9',fontSize:13}}><span style={{color:'#64748b'}}>Type</span><span style={{fontWeight:600,textTransform:'capitalize'}}>{user.businessType.replace('_',' ')}</span></div>}
          {user.gstNo&&<div style={{display:'flex',justifyContent:'space-between',padding:'7px 0',borderBottom:'1px solid #f1f5f9',fontSize:13}}><span style={{color:'#64748b'}}>GST No</span><span style={{fontWeight:600,fontFamily:'monospace'}}>{user.gstNo}</span></div>}
          {user.yearEst&&<div style={{display:'flex',justifyContent:'space-between',padding:'7px 0',fontSize:13}}><span style={{color:'#64748b'}}>Established</span><span style={{fontWeight:600}}>{user.yearEst}</span></div>}
        </div>
      )}

      {/* Services */}
      <div className="card" style={{marginBottom:12}}>
        <div style={{fontSize:11,fontWeight:700,color:'#4f46e5',marginBottom:10,letterSpacing:.5}}>⚙️ SERVICES OFFERED</div>
        <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
          {user.services?.map(s=><span key={s} className="badge bg-v">{t[s]} · ₹{SERVICE_PRICES[s]}/item</span>)}
        </div>
      </div>

      {/* Documents */}
      <div className="card">
        <div style={{fontSize:11,fontWeight:700,color:'#4f46e5',marginBottom:10,letterSpacing:.5}}>📄 DOCUMENTS</div>
        <div style={{display:'flex',flexDirection:'column',gap:8}}>
          {/* Shop Licence */}
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',background:user.shopLicenceName?'#f0fdf4':'#f8faff',border:`1px solid ${user.shopLicenceName?'#6ee7b7':'#e2e8f0'}`,borderRadius:10,padding:'10px 12px'}}>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <span style={{fontSize:20}}>🏪</span>
              <div>
                <div style={{fontWeight:600,fontSize:13}}>Shop / Trade Licence</div>
                <div style={{fontSize:11,color:'#64748b'}}>{user.shopLicenceName||"Not uploaded"}</div>
              </div>
            </div>
            <span className={`badge ${user.shopLicenceName?"bg-g":"bg-o"}`}>{user.shopLicenceName?"✅ Uploaded":"Optional"}</span>
          </div>
          {/* Udyam */}
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',background:user.udyamName?'#f0fdf4':'#f8faff',border:`1px solid ${user.udyamName?'#6ee7b7':'#e2e8f0'}`,borderRadius:10,padding:'10px 12px'}}>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <span style={{fontSize:20}}>🏛️</span>
              <div>
                <div style={{fontWeight:600,fontSize:13}}>Udyam Aadhaar / MSME</div>
                <div style={{fontSize:11,color:'#64748b'}}>{user.udyamNo?`Reg: ${user.udyamNo}`:user.udyamName||"Not uploaded"}</div>
              </div>
            </div>
            <span className={`badge ${user.udyamName?"bg-g":"bg-o"}`}>{user.udyamName?"✅ Uploaded":"Optional"}</span>
          </div>
          {!user.shopLicenceName&&!user.udyamName&&(
            <div style={{fontSize:11,color:'#94a3b8',textAlign:'center',padding:'4px 0'}}>Documents can be uploaded during registration or by contacting Admin</div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// ADMIN APP — add partner, google sheet export, full control
// ============================================================
function AdminApp({t,customers,partners,orders,challans,addPartner,updateStatus,deliveryPersons,showToast,setCustomers,setPartners,setOrders}){
  const [tab,setTab]=useState("overview");
  const [showAddPartner,setShowAddPartner]=useState(false);
  const [gsTab,setGsTab]=useState("customers");   // in-app data viewer tab
  const [showGS,setShowGS]=useState(false);       // show/hide data viewer panel
  const [copiedCSV,setCopiedCSV]=useState("");
  const done=orders.filter(o=>o.status==="delivered");
  const totalRev=done.reduce((a,o)=>a+o.amount,0);
  const totalComm=partners.reduce((acc,p)=>{
    const pDone=orders.filter(o=>o.partnerId===p.id&&o.status==="delivered");
    return acc+pDone.slice(FREE_ORDERS_LIMIT).reduce((a,o)=>a+calcAdminFee(o.amount),0);
  },0);

  const handleExport=(type)=>{
    const data=type==="customers"?customers:type==="partners"?partners:orders;
    exportToGSheet(type,data);
    showToast(`${type} CSV download started ✅`,"g");
  };

  const handleCopyCSV=(type)=>{
    const data=type==="customers"?customers:type==="partners"?partners:orders;
    const csv=buildCSV(type,data);
    if(navigator.clipboard){
      navigator.clipboard.writeText(csv).then(()=>{
        setCopiedCSV(type);
        setTimeout(()=>setCopiedCSV(""),2500);
        showToast(`${type} CSV copied! Paste into Google Sheets ✅`,"g");
      });
    }
  };

  return(
    <div className="pb">
      <div style={{background:'linear-gradient(135deg,#1e1b4b,#312e81)',padding:'18px 16px',color:'#fff'}}>
        <div style={{fontWeight:800,fontSize:18,fontFamily:'Nunito,sans-serif'}}>🛡️ Admin Control Panel</div>
        <div style={{fontSize:12,opacity:.7,marginTop:2}}>Full platform control</div>
      </div>
      <div className="sec">
        {/* ── GOOGLE SHEETS PANEL ── */}
        <div style={{background:'linear-gradient(90deg,#d1fae5,#ecfdf5)',border:'2px solid #10b981',borderRadius:12,padding:'12px 14px',marginBottom:14}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:8}}>
            <div>
              <div style={{fontWeight:700,fontSize:13,color:'#065f46'}}>📊 Data Export &amp; Google Sheet Sync</div>
              <div style={{fontSize:11,color:'#047857'}}>Download CSV → Import to Google Sheets, or Copy &amp; Paste directly</div>
            </div>
            <button className="btn btn-g btn-xs" onClick={()=>setShowGS(v=>!v)}>
              {showGS?"▲ Hide Viewer":"📋 View / Export Data"}
            </button>
          </div>

          {showGS&&(
            <div style={{marginTop:14}}>
              {/* Sub-tabs */}
              <div style={{display:'flex',gap:4,marginBottom:10}}>
                {["customers","partners","orders"].map(tp=>(
                  <button key={tp} onClick={()=>setGsTab(tp)}
                    style={{flex:1,padding:'7px 4px',border:'none',borderRadius:8,fontWeight:700,fontSize:11,cursor:'pointer',
                      background:gsTab===tp?'#10b981':'rgba(255,255,255,.6)',
                      color:gsTab===tp?'#fff':'#065f46',textTransform:'capitalize'}}>
                    {tp==="customers"?"👥 Customers":tp==="partners"?"🧺 Partners":"📦 Orders"}
                  </button>
                ))}
              </div>

              {/* Action buttons */}
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:6,marginBottom:10}}>
                <button className="btn btn-g btn-xs" style={{display:'flex',alignItems:'center',justifyContent:'center',gap:5}}
                  onClick={()=>handleExport(gsTab)}>
                  ⬇️ Download CSV
                </button>
                <button className="btn btn-xs" style={{background:copiedCSV===gsTab?'#4f46e5':'#fff',color:copiedCSV===gsTab?'#fff':'#065f46',border:'2px solid #10b981',display:'flex',alignItems:'center',justifyContent:'center',gap:5}}
                  onClick={()=>handleCopyCSV(gsTab)}>
                  {copiedCSV===gsTab?"✅ Copied!":"📋 Copy CSV"}
                </button>
              </div>

              {/* Google Sheets import steps */}
              <div style={{background:'rgba(255,255,255,.7)',borderRadius:8,padding:'8px 12px',fontSize:11,color:'#065f46',marginBottom:10,lineHeight:1.7}}>
                <b>📌 How to import to Google Sheets:</b><br/>
                1. Click <b>Download CSV</b> or <b>Copy CSV</b><br/>
                2. Go to <b>sheets.google.com</b> → Create new sheet<br/>
                3. <b>File → Import</b> (for download) <b>OR</b> paste directly into cell A1<br/>
                4. Select "Comma" as separator → Done!
              </div>

              {/* In-App Data Table */}
              <div style={{background:'#fff',borderRadius:8,overflow:'auto',maxHeight:260,border:'1px solid #6ee7b7'}}>
                {gsTab==="customers" && (
                  <table style={{width:'100%',borderCollapse:'collapse',fontSize:11}}>
                    <thead style={{background:'#10b981',color:'#fff',position:'sticky',top:0}}>
                      <tr>{["Name","Email","Contact","Address","Pincode","Lat","Lng"].map(h=><th key={h} style={{padding:'6px 10px',textAlign:'left',fontWeight:700,whiteSpace:'nowrap'}}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {customers.map((c,i)=>(
                        <tr key={c.id} style={{background:i%2===0?'#f0fdf4':'#fff'}}>
                          <td style={{padding:'5px 10px',fontWeight:600}}>{c.name}</td>
                          <td style={{padding:'5px 10px',color:'#64748b'}}>{c.email}</td>
                          <td style={{padding:'5px 10px'}}>{c.contact}</td>
                          <td style={{padding:'5px 10px',maxWidth:120,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{c.address}</td>
                          <td style={{padding:'5px 10px'}}>{c.pincode}</td>
                          <td style={{padding:'5px 10px',color:'#4f46e5'}}>{c.lat}</td>
                          <td style={{padding:'5px 10px',color:'#4f46e5'}}>{c.lng}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {gsTab==="partners" && (
                  <table style={{width:'100%',borderCollapse:'collapse',fontSize:11}}>
                    <thead style={{background:'#10b981',color:'#fff',position:'sticky',top:0}}>
                      <tr>{["Business Name","Owner","Email","Contact","Address","Pincode","Services","Orders"].map(h=><th key={h} style={{padding:'6px 10px',textAlign:'left',fontWeight:700,whiteSpace:'nowrap'}}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {partners.map((p,i)=>(
                        <tr key={p.id} style={{background:i%2===0?'#f0fdf4':'#fff'}}>
                          <td style={{padding:'5px 10px',fontWeight:700,color:'#4f46e5'}}>{pName(p)}</td>
                          <td style={{padding:'5px 10px',fontWeight:400,color:'#64748b',fontSize:10}}>{p.name}</td>
                          <td style={{padding:'5px 10px',color:'#64748b'}}>{p.email}</td>
                          <td style={{padding:'5px 10px'}}>{p.contact}</td>
                          <td style={{padding:'5px 10px',maxWidth:110,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{p.address}</td>
                          <td style={{padding:'5px 10px'}}>{p.pincode}</td>
                          <td style={{padding:'5px 10px'}}>{(p.services||[]).join(', ')}</td>
                          <td style={{padding:'5px 10px',fontWeight:700,color:'#4f46e5'}}>{p.completedOrders}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {gsTab==="orders" && (
                  <table style={{width:'100%',borderCollapse:'collapse',fontSize:11}}>
                    <thead style={{background:'#10b981',color:'#fff',position:'sticky',top:0}}>
                      <tr>{["Order ID","Customer","Partner","Services","Items","Amount","Status","Date"].map(h=><th key={h} style={{padding:'6px 10px',textAlign:'left',fontWeight:700,whiteSpace:'nowrap'}}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {[...orders].reverse().map((o,i)=>{
                        const c=customers.find(x=>x.id===o.customerId);
                        const p=partners.find(x=>x.id===o.partnerId);
                        return(
                          <tr key={o.id} style={{background:i%2===0?'#f0fdf4':'#fff'}}>
                            <td style={{padding:'5px 10px',fontWeight:600,color:'#4f46e5'}}>{o.id}</td>
                            <td style={{padding:'5px 10px'}}>{c?.name||o.customerId}</td>
                            <td style={{padding:'5px 10px'}}>{pName(p)||o.partnerId}</td>
                            <td style={{padding:'5px 10px'}}>{(o.services||[]).join(', ')}</td>
                            <td style={{padding:'5px 10px',textAlign:'center'}}>{o.items}</td>
                            <td style={{padding:'5px 10px',fontWeight:700}}>₹{o.amount}</td>
                            <td style={{padding:'5px 10px'}}>
                              <span style={{background:o.status==="delivered"?'#d1fae5':o.status==="outForDelivery"?'#fef3c7':'#dbeafe',color:o.status==="delivered"?'#065f46':o.status==="outForDelivery"?'#92400e':'#1e40af',borderRadius:20,padding:'2px 8px',fontSize:10,fontWeight:700}}>
                                {o.status}
                              </span>
                            </td>
                            <td style={{padding:'5px 10px',color:'#64748b'}}>{o.date}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
              <div style={{fontSize:10,color:'#6b7280',marginTop:6,textAlign:'right'}}>{gsTab==="customers"?customers.length:gsTab==="partners"?partners.length:orders.length} records · Live data</div>
            </div>
          )}
        </div>
        <div className="tabs">
          {["overview","orders","customers","partners","challans"].map(tb=>(
            <button key={tb} className={`tab${tab===tb?" active":""}`} onClick={()=>setTab(tb)} style={{fontSize:11,textTransform:'capitalize'}}>{tb}</button>
          ))}
        </div>

        {tab==="overview" && <>
          <div className="g2" style={{marginBottom:14}}>
            {[[orders.length,"Total Orders"],[customers.length,"Customers"],[partners.length,"Partners"],["₹"+totalComm,"Commission"]].map(([v,l])=>(
              <div key={l} className="stat"><div className="stat-v">{v}</div><div className="stat-l">{l}</div></div>
            ))}
          </div>
          <div className="card" style={{marginBottom:12}}>
            <div style={{fontWeight:700,marginBottom:10}}>Commission Summary</div>
            {partners.map(p=>{
              const pDone=orders.filter(o=>o.partnerId===p.id&&o.status==="delivered").length;
              const fee=orders.filter(o=>o.partnerId===p.id&&o.status==="delivered").slice(FREE_ORDERS_LIMIT).reduce((a,o)=>a+calcAdminFee(o.amount),0);
              return(
                <div key={p.id} className="or">
                  <div><div style={{fontWeight:600,fontSize:13}}>{pName(p)}</div>
                  <div style={{fontSize:11,color:'#64748b'}}>Owner: {p.name} · {pDone} orders · {pDone<=FREE_ORDERS_LIMIT?`Free (${pDone}/${FREE_ORDERS_LIMIT})`:"+charged"}</div></div>
                  <span style={{fontWeight:700,color:'#4f46e5'}}>₹{fee}</span>
                </div>
              );
            })}
          </div>
          <button className="btn btn-p" style={{width:'100%'}} onClick={()=>setShowAddPartner(true)}>➕ {t.addPartner}</button>
        </>}

        {tab==="orders" && <>
          <div className="sec-title">{t.orders} ({orders.length})</div>
          {[...orders].reverse().map(o=>{
            const p=partners.find(x=>x.id===o.partnerId);
            const c=customers.find(x=>x.id===o.customerId);
            return(
              <div key={o.id} className="card" style={{marginBottom:8,padding:12}}>
                <div style={{display:'flex',justifyContent:'space-between'}}>
                  <span style={{fontWeight:700,fontSize:12}}>#{o.id}</span>
                  <span className={`badge ${o.status==="delivered"?"bg-g":"bg-b"}`} style={{fontSize:10}}>{t[o.status]||o.status}</span>
                </div>
                <div style={{fontSize:11,color:'#64748b',marginTop:3}}>👤{c?.name} → 🧺{pName(p)}</div>
                <div style={{fontSize:11,marginTop:2}}>₹{o.amount} · {o.items} items · {o.date}</div>
                <div style={{display:'flex',gap:6,marginTop:6,flexWrap:'wrap'}}>
                  {ORDER_STATUSES.filter(s=>s!==o.status).slice(0,2).map(s=>(
                    <button key={s} className="btn btn-xs btn-p" onClick={()=>{updateStatus(o.id,s);showToast("Status updated","g");}}>→{t[s]?.slice(0,8)}</button>
                  ))}
                </div>
              </div>
            );
          })}
        </>}

        {tab==="customers" && <>
          <div className="sec-title">Customers ({customers.length})</div>
          {customers.map(c=>(
            <div key={c.id} className="card" style={{marginBottom:8,padding:12}}>
              <div style={{fontWeight:700}}>{c.name}</div>
              <div style={{fontSize:12,color:'#64748b'}}>{c.email} · {c.contact}</div>
              <div style={{fontSize:12,color:'#64748b'}}>{c.address} · {c.pincode}</div>
              <div style={{fontSize:11,color:'#4f46e5',marginTop:2}}>📍{c.lat}, {c.lng}</div>
              <div style={{fontSize:12,fontWeight:600,marginTop:4}}>Orders: {orders.filter(o=>o.customerId===c.id).length}</div>
            </div>
          ))}
        </>}

        {tab==="partners" && <>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
            <div style={{fontWeight:700,fontSize:16}}>Partners ({partners.length})</div>
            <button className="btn btn-p btn-sm" onClick={()=>setShowAddPartner(true)}>➕ Add</button>
          </div>
          {partners.map(p=>{
            const pOrds=orders.filter(o=>o.partnerId===p.id);
            const done=pOrds.filter(o=>o.status==="delivered").length;
            return(
              <div key={p.id} className="card" style={{marginBottom:8,padding:12}}>
                <div style={{display:'flex',gap:10,alignItems:'center'}}>
                  {p.photo&&<img src={p.photo} style={{width:42,height:42,borderRadius:10,objectFit:'cover'}}/>}
                  <div>
                    <div style={{fontWeight:700,color:'#1a1a2e'}}>{pName(p)}</div>
                    <div style={{fontSize:11,color:'#4f46e5',fontWeight:600}}>Owner: {p.name}</div>
                    <div style={{fontSize:11,color:'#64748b'}}>{p.email} · {p.contact}</div>
                  </div>
                </div>
                <div style={{fontSize:12,color:'#64748b',marginTop:6}}>{p.address} · {p.pincode}</div>
                <div style={{fontSize:11,color:'#4f46e5',marginTop:2}}>📍{p.lat}, {p.lng}</div>
                <div style={{display:'flex',flexWrap:'wrap',gap:4,marginTop:6}}>
                  {p.services?.map(s=><span key={s} className="badge bg-b" style={{fontSize:10}}>{t[s]}</span>)}
                </div>
                <div style={{fontSize:12,marginTop:6}}>Orders: <b>{pOrds.length}</b> · Done: <b style={{color:'#10b981'}}>{done}</b> · Fee: <b style={{color:done>FREE_ORDERS_LIMIT?'#f59e0b':'#10b981'}}>{done<=FREE_ORDERS_LIMIT?`Free(${done}/${FREE_ORDERS_LIMIT})`:"Charging"}</b></div>
              </div>
            );
          })}
        </>}

        {tab==="challans" && <>
          <div className="sec-title">COD Challans ({challans.length})</div>
          {challans.length===0&&<div className="card" style={{textAlign:'center',color:'#94a3b8',padding:36}}>No challans submitted yet</div>}
          {[...challans].reverse().map(ch=>(
            <div key={ch.id} className="challan-card">
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
                <span style={{fontWeight:700}}>#{ch.id}</span>
                <span className="badge bg-g">{ch.status||"Submitted"}</span>
              </div>
              <div style={{fontSize:13}}>Delivery Person: <b>{ch.deliveryPersonName}</b></div>
              <div style={{fontSize:13}}>Date: {ch.date}</div>
              <div style={{fontSize:13}}>Orders: {ch.orderIds?.join(', ')}</div>
              <div style={{fontSize:16,fontWeight:800,marginTop:8}}>Total: ₹{ch.totalAmount}</div>
            </div>
          ))}
        </>}
      </div>

      {showAddPartner&&(
        <div className="ov" onClick={()=>setShowAddPartner(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <AddPartnerForm t={t} onAdd={(d)=>{addPartner(d);setShowAddPartner(false);}} onClose={()=>setShowAddPartner(false)}/>
          </div>
        </div>
      )}
    </div>
  );
}

function AddPartnerForm({t,onAdd,onClose}){
  const [aTab,setATab]=useState(0);
  const [form,setForm]=useState({name:"",email:"",password:"pass123",contact:"",address:"",pincode:"",lat:"",lng:"",photo:"",services:[],businessName:"",businessType:"proprietorship",gstNo:"",yearEst:"",shopLicenceName:"",shopLicenceB64:"",udyamNo:"",udyamName:"",udyamB64:""});
  const [locMsg,setLocMsg]=useState("");
  const [formErr,setFormErr]=useState("");
  const getLocation=()=>{if(navigator.geolocation){navigator.geolocation.getCurrentPosition(pos=>{setForm(f=>({...f,lat:pos.coords.latitude.toFixed(6),lng:pos.coords.longitude.toFixed(6)}));setLocMsg("Location fetched!");},()=>setLocMsg("Enter manually."));}};
  const readB64=(file,cb)=>{const r=new FileReader();r.onload=e=>cb(e.target.result);r.readAsDataURL(file);};
  const handleFile=(nk,bk,e)=>{const file=e.target.files[0];if(!file)return;readB64(file,b64=>setForm(f=>({...f,[nk]:file.name,[bk]:b64})));};
  const svcToggle=(s)=>setForm(f=>({...f,services:f.services.includes(s)?f.services.filter(x=>x!==s):[...f.services,s]}));
  const adminTabs=["👤 Basic","🏪 Business","📄 Docs"];
  return(
    <>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
        <span style={{fontWeight:700,fontSize:15}}>➕ {t.addPartner}</span>
        <button className="btn btn-r btn-xs" onClick={onClose}>✕</button>
      </div>
      <div style={{display:'flex',borderRadius:10,overflow:'hidden',border:'2px solid #e0e7ff',marginBottom:12}}>
        {adminTabs.map((lbl,i)=>(
          <button key={i} onClick={()=>setATab(i)} style={{flex:1,padding:'8px 4px',border:'none',fontWeight:700,fontSize:11,cursor:'pointer',background:i===aTab?'#4f46e5':'#f8faff',color:i===aTab?'#fff':'#94a3b8',borderRight:i<2?'1px solid #c7d2fe':'none'}}>{lbl}</button>
        ))}
      </div>

      {aTab===0 && <>
        {[["name",t.name],["email",t.email],["password","Password"],["contact",t.contact],["address",t.address],["pincode",t.pincode]].map(([k,l])=>(
          <div className="fg" key={k}><label>{l}</label><input className="fi" value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))}/></div>
        ))}
        <div className="g2">
          <div className="fg"><label>{t.lat}</label><input className="fi" placeholder="21.1458" value={form.lat} onChange={e=>setForm(f=>({...f,lat:e.target.value}))}/></div>
          <div className="fg"><label>{t.lng}</label><input className="fi" placeholder="79.0882" value={form.lng} onChange={e=>setForm(f=>({...f,lng:e.target.value}))}/></div>
        </div>
        <button className="loc-btn" onClick={getLocation}>📍 {t.getLocation}</button>
        {locMsg&&<div style={{fontSize:11,color:'#4f46e5',marginTop:4}}>{locMsg}</div>}
      </>}

      {aTab===1 && <>
        <div className="fg"><label>Business / Shop Name *</label><input className="fi" placeholder="e.g. Sharma Laundry" value={form.businessName} onChange={e=>setForm(f=>({...f,businessName:e.target.value}))}/></div>
        <div className="fg"><label>Business Type</label>
          <select className="fs" value={form.businessType} onChange={e=>setForm(f=>({...f,businessType:e.target.value}))}>
            <option value="proprietorship">Sole Proprietorship</option><option value="partnership">Partnership</option><option value="pvt_ltd">Private Limited</option><option value="llp">LLP</option><option value="other">Other</option>
          </select>
        </div>
        <div className="fg"><label>GST No <span style={{color:'#94a3b8',fontWeight:400}}>(optional)</span></label><input className="fi" placeholder="22AAAAA0000A1Z5" value={form.gstNo} onChange={e=>setForm(f=>({...f,gstNo:e.target.value.toUpperCase()}))} maxLength={15}/></div>
        <div className="fg"><label>Year Est.</label><input className="fi" type="number" placeholder="2015" value={form.yearEst} onChange={e=>setForm(f=>({...f,yearEst:e.target.value}))}/></div>
        <div className="fg"><label>Photo URL</label><input className="fi" placeholder="https://..." value={form.photo} onChange={e=>setForm(f=>({...f,photo:e.target.value}))}/></div>
        <div className="fg"><label>Services *</label>
          <div style={{display:'flex',flexWrap:'wrap',gap:6,marginTop:4}}>
            {["wash","iron","colour","dry"].map(s=>(
              <button key={s} className={`sc${form.services.includes(s)?" sel":""}`} onClick={()=>svcToggle(s)}>{t[s]} ₹{SERVICE_PRICES[s]}</button>
            ))}
          </div>
        </div>
      </>}

      {aTab===2 && <>
        <div className="alert al-o" style={{fontSize:12,marginBottom:10}}>📄 All documents are optional</div>
        <div style={{border:'2px dashed #c7d2fe',borderRadius:10,padding:12,marginBottom:10,background:'#fafbff'}}>
          <div style={{fontWeight:700,fontSize:13,marginBottom:6}}>🏪 Shop / Trade Licence</div>
          {form.shopLicenceName?(
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',background:'#f0fdf4',border:'1px solid #6ee7b7',borderRadius:8,padding:'7px 10px'}}>
              <span style={{fontSize:12,fontWeight:600,color:'#065f46'}}>📎 {form.shopLicenceName} ✅</span>
              <button className="btn btn-r btn-xs" onClick={()=>setForm(f=>({...f,shopLicenceName:"",shopLicenceB64:""}))}>✕</button>
            </div>
          ):(
            <label style={{display:'flex',alignItems:'center',justifyContent:'center',gap:6,background:'#eef2ff',border:'2px solid #c7d2fe',borderRadius:8,padding:'9px',cursor:'pointer',fontSize:12,fontWeight:600,color:'#4f46e5'}}>
              <input type="file" accept="image/*,.pdf" style={{display:'none'}} onChange={e=>handleFile("shopLicenceName","shopLicenceB64",e)}/>📤 Upload Licence
            </label>
          )}
        </div>
        <div style={{border:'2px dashed #fcd34d',borderRadius:10,padding:12,background:'#fffbf0'}}>
          <div style={{fontWeight:700,fontSize:13,marginBottom:6}}>🏛️ Udyam Aadhaar / MSME</div>
          <div className="fg"><label>Udyam No. (optional)</label><input className="fi" placeholder="UDYAM-XX-00-0000000" value={form.udyamNo} onChange={e=>setForm(f=>({...f,udyamNo:e.target.value.toUpperCase()}))} maxLength={19}/></div>
          {form.udyamName?(
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',background:'#f0fdf4',border:'1px solid #6ee7b7',borderRadius:8,padding:'7px 10px'}}>
              <span style={{fontSize:12,fontWeight:600,color:'#065f46'}}>📎 {form.udyamName} ✅</span>
              <button className="btn btn-r btn-xs" onClick={()=>setForm(f=>({...f,udyamName:"",udyamB64:""}))}>✕</button>
            </div>
          ):(
            <label style={{display:'flex',alignItems:'center',justifyContent:'center',gap:6,background:'#fef9c3',border:'2px solid #fde68a',borderRadius:8,padding:'9px',cursor:'pointer',fontSize:12,fontWeight:600,color:'#92400e',marginTop:6}}>
              <input type="file" accept="image/*,.pdf" style={{display:'none'}} onChange={e=>handleFile("udyamName","udyamB64",e)}/>📤 Upload Udyam Cert.
            </label>
          )}
        </div>
      </>}

      {formErr&&<div className="alert al-r" style={{marginTop:10}}>⚠ {formErr}</div>}
      <div style={{display:'flex',gap:8,marginTop:12}}>
        {aTab>0&&<button className="btn btn-o btn-sm" style={{flex:1}} onClick={()=>setATab(a=>a-1)}>← Back</button>}
        {aTab<2
          ?<button className="btn btn-p btn-sm" style={{flex:2}} onClick={()=>setATab(a=>a+1)}>Next →</button>
          :<button className="btn btn-p btn-sm" style={{flex:2}} onClick={()=>{if(!form.name||!form.email||!form.businessName){setFormErr("Name, Email & Business Name required");return;}onAdd({...form,lat:parseFloat(form.lat)||0,lng:parseFloat(form.lng)||0});}}>✅ Add Partner</button>
        }
      </div>
    </>
  );
}

// ============================================================
// DELIVERY PERSON APP — COD + Challan system
// ============================================================
function DeliveryApp({t,user,orders,submitChallan,challans,customers,partners,showToast}){
  const [tab,setTab]=useState("today");
  const today=new Date().toISOString().slice(0,10);
  const myOrders=orders.filter(o=>o.deliveryPersonId===user.id);
  const todayOrders=myOrders.filter(o=>o.date===today);
  const outForDel=todayOrders.filter(o=>o.status==="outForDelivery");
  const todayDelivered=todayOrders.filter(o=>o.status==="delivered");
  const pendingCOD=myOrders.filter(o=>o.status==="outForDelivery"&&!o.codCollected);
  const incompleteDel=myOrders.filter(o=>o.status==="outForDelivery");
  const totalTodayCOD=todayDelivered.filter(o=>o.codCollected).reduce((a,o)=>a+o.amount,0);
  const myChallan=challans.filter(c=>c.deliveryPersonId===user.id);

  const [selOrders,setSelOrders]=useState([]);
  const [challanNote,setChallanNote]=useState("");

  const toggleOrderSel=(id)=>setSelOrders(p=>p.includes(id)?p.filter(x=>x!==id):[...p,id]);
  const totalSel=selOrders.reduce((a,id)=>{const o=orders.find(x=>x.id===id);return a+(o?o.amount:0);},0);

  const handleChallan=()=>{
    if(selOrders.length===0)return;
    submitChallan({deliveryPersonId:user.id,deliveryPersonName:user.name,orderIds:selOrders,totalAmount:totalSel,date:today,note:challanNote,status:"Submitted"});
    setSelOrders([]);setChallanNote("");
  };

  return(
    <div className="pb">
      <div style={{background:'linear-gradient(135deg,#0f172a,#1e3a5f)',padding:'18px 16px',color:'#fff'}}>
        <div style={{fontWeight:800,fontSize:17,fontFamily:'Nunito,sans-serif'}}>🚚 Delivery Dashboard</div>
        <div style={{fontSize:12,opacity:.7,marginTop:2}}>👤{user.name} · Zone: {user.zone||"N/A"}</div>
        <div className="g3" style={{marginTop:12}}>
          {[[outForDel.length,"Out for Del"],[todayDelivered.length,"Delivered"],["₹"+totalTodayCOD,"COD Today"]].map(([v,l])=>(
            <div key={l} style={{background:'rgba(255,255,255,.12)',borderRadius:10,padding:'8px 10px',textAlign:'center'}}>
              <div style={{fontSize:20,fontWeight:900}}>{v}</div><div style={{fontSize:10}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="sec">
        <div className="tabs">
          <button className={`tab${tab==="today"?" active":""}`} onClick={()=>setTab("today")}>📦 Today</button>
          <button className={`tab${tab==="challan"?" active":""}`} onClick={()=>setTab("challan")}>📋 Challan</button>
          <button className={`tab${tab==="incomplete"?" active":""}`} onClick={()=>setTab("incomplete")} style={{position:'relative'}}>
            ⚠ Incomplete
            {incompleteDel.length>0&&<span style={{position:'absolute',top:2,right:4,background:'#ef4444',borderRadius:'50%',width:16,height:16,display:'flex',alignItems:'center',justifyContent:'center',fontSize:9,color:'#fff',fontWeight:700}}>{incompleteDel.length}</span>}
          </button>
          <button className={`tab${tab==="history"?" active":""}`} onClick={()=>setTab("history")}>📜 History</button>
        </div>

        {tab==="today" && <>
          <div className="sec-title">Today's Deliveries — {today}</div>
          {todayOrders.length===0&&<div className="card" style={{textAlign:'center',color:'#94a3b8',padding:30}}>No deliveries today</div>}
          {todayOrders.map(o=>{
            const c=customers.find(x=>x.id===o.customerId);
            const p=partners.find(x=>x.id===o.partnerId);
            return(
              <div key={o.id} style={{background:'#fff',borderRadius:12,padding:14,marginBottom:10,border:'1px solid #e2e8f0',boxShadow:'0 2px 10px rgba(0,0,0,.05)'}}>
                <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                  <span style={{fontWeight:700,fontSize:13}}>#{o.id}</span>
                  <span className={`badge ${o.status==="delivered"?"bg-g":o.status==="outForDelivery"?"bg-o":"bg-b"}`}>{t[o.status]||o.status}</span>
                </div>
                <div style={{fontSize:12,color:'#64748b'}}>👤{c?.name} · 📞{c?.contact}</div>
                <div style={{fontSize:12,color:'#64748b'}}>📍{c?.address}</div>
                <div style={{fontSize:12,color:'#64748b'}}>🧺{pName(p)}</div>
                <div className="cod-banner" style={{marginTop:8,fontSize:12}}>💵 COD: ₹{o.amount} · {o.codCollected?"✅ Collected":"⏳ Pending"}</div>
              </div>
            );
          })}
        </>}

        {tab==="challan" && <>
          <div className="sec-title">📋 {t.challan} — Submit COD Collection</div>
          <div className="alert al-b">Select orders to include in today's challan submission</div>
          {pendingCOD.map(o=>{
            const c=customers.find(x=>x.id===o.customerId);
            const sel=selOrders.includes(o.id);
            return(
              <div key={o.id} style={{background:sel?'#eef2ff':'#fff',borderRadius:12,padding:12,marginBottom:8,border:`2px solid ${sel?'#4f46e5':'#e2e8f0'}`,cursor:'pointer'}} onClick={()=>toggleOrderSel(o.id)}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <div>
                    <div style={{fontWeight:700,fontSize:13}}>#{o.id}</div>
                    <div style={{fontSize:11,color:'#64748b'}}>👤{c?.name} · 📍{c?.address}</div>
                  </div>
                  <div style={{textAlign:'right'}}>
                    <div style={{fontWeight:800,fontSize:15,color:'#4f46e5'}}>₹{o.amount}</div>
                    <div style={{fontSize:10,color:sel?'#4f46e5':'#94a3b8'}}>{sel?"✓ Selected":"Tap to select"}</div>
                  </div>
                </div>
              </div>
            );
          })}
          {pendingCOD.length===0&&<div className="card" style={{textAlign:'center',color:'#94a3b8',padding:30}}>No pending COD orders</div>}
          {selOrders.length>0&&(
            <div className="challan-card" style={{marginTop:12}}>
              <div style={{fontSize:13,marginBottom:8}}>📋 Challan Preview</div>
              <div style={{fontSize:13}}>Selected Orders: <b>{selOrders.length}</b></div>
              <div style={{fontSize:16,fontWeight:800,marginTop:6}}>Total COD: ₹{totalSel}</div>
              <div className="fg" style={{marginTop:12}}>
                <label style={{color:'#a5f3fc'}}>Notes (optional)</label>
                <input className="fi" style={{background:'rgba(255,255,255,.1)',border:'1px solid rgba(255,255,255,.3)',color:'#fff'}} placeholder="Any remarks..." value={challanNote} onChange={e=>setChallanNote(e.target.value)}/>
              </div>
              <button className="btn btn-g" style={{width:'100%',marginTop:10}} onClick={handleChallan}>✅ {t.submitChallan} · ₹{totalSel}</button>
            </div>
          )}
        </>}

        {tab==="incomplete" && <>
          <div className="sec-title">⚠ {t.deliveryIncomplete}</div>
          {incompleteDel.length===0?<div className="card" style={{textAlign:'center',color:'#10b981',padding:30}}>✅ All deliveries complete!</div>:(
            <>
              <div className="alert al-r">⚠ {incompleteDel.length} delivery(ies) still pending for {user.name}</div>
              {incompleteDel.map(o=>{
                const c=customers.find(x=>x.id===o.customerId);
                const p=partners.find(x=>x.id===o.partnerId);
                return(
                  <div key={o.id} style={{background:'#fff5f5',border:'2px solid #ef4444',borderRadius:12,padding:14,marginBottom:10}}>
                    <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                      <span style={{fontWeight:700,color:'#ef4444'}}>#{o.id} — PENDING</span>
                      <span className="badge bg-r">Not Delivered</span>
                    </div>
                    <div style={{fontSize:12,color:'#64748b'}}>👤{c?.name} · 📞{c?.contact}</div>
                    <div style={{fontSize:12,color:'#64748b'}}>📍{c?.address}</div>
                    <div style={{fontSize:12,color:'#64748b'}}>🧺 From: {pName(p)}</div>
                    <div style={{fontWeight:700,color:'#ef4444',marginTop:6}}>COD Pending: ₹{o.amount}</div>
                    <div style={{fontSize:11,color:'#64748b',marginTop:2}}>Order Date: {o.date}</div>
                  </div>
                );
              })}
              <div style={{background:'#fef2f2',border:'2px solid #ef4444',borderRadius:12,padding:14,marginTop:4}}>
                <div style={{fontWeight:700,fontSize:14,color:'#991b1b'}}>📊 Summary for {user.name}</div>
                <div style={{fontSize:13,marginTop:6}}>Total Pending Orders: <b>{incompleteDel.length}</b></div>
                <div style={{fontSize:13}}>Total COD Outstanding: <b>₹{incompleteDel.reduce((a,o)=>a+o.amount,0)}</b></div>
                <div style={{fontSize:11,color:'#64748b',marginTop:4}}>Please collect and submit challan immediately</div>
              </div>
            </>
          )}
        </>}

        {tab==="history" && <>
          <div className="sec-title">📜 {t.challanHistory} ({myChallan.length})</div>
          {myChallan.length===0&&<div className="card" style={{textAlign:'center',color:'#94a3b8',padding:30}}>No challans submitted yet</div>}
          {[...myChallan].reverse().map(ch=>(
            <div key={ch.id} className="challan-card">
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
                <span style={{fontWeight:700}}>#{ch.id}</span>
                <span className="badge bg-g">{ch.status}</span>
              </div>
              <div style={{fontSize:13}}>Date: {ch.date}</div>
              <div style={{fontSize:13}}>Orders: {ch.orderIds?.length} · {ch.orderIds?.join(', ')}</div>
              {ch.note&&<div style={{fontSize:12,opacity:.8,marginTop:4}}>Note: {ch.note}</div>}
              <div style={{fontSize:18,fontWeight:800,marginTop:8}}>₹{ch.totalAmount}</div>
            </div>
          ))}
        </>}
      </div>
    </div>
  );
}

// ============================================================
// BOTTOM NAV
// ============================================================
function BNav({t,tab,setTab,type}){
  const customerTabs=[
    {id:"home",label:"Nearby",icon:"🏠"},
    {id:"orders",label:"Orders",icon:"📦"},
    {id:"track",label:"Track",icon:"📍"},
    {id:"profile",label:"Profile",icon:"👤"},
  ];
  const partnerTabs=[
    {id:"dashboard",label:"Home",icon:"🏠"},
    {id:"queue",label:"FIFO Queue",icon:"📋"},
    {id:"orders",label:"Orders",icon:"📦"},
    {id:"profile",label:"Profile",icon:"👤"},
  ];
  const tabs=type==="customer"?customerTabs:partnerTabs;
  return(
    <div className="bnav">
      {tabs.map(tb=>(
        <button key={tb.id} className={`bnav-item${tab===tb.id?" active":""}`} onClick={()=>setTab(tb.id)}>
          <span style={{fontSize:18}}>{tb.icon}</span>{tb.label}
        </button>
      ))}
    </div>
  );
}
