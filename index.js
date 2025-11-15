// --- CONSTANTS ---

const ICONS = {
  upload: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>`,
  download: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>`,
  box: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-9 h-9 text-indigo-600"><path stroke-linecap="round" stroke-linejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" /></svg>`,
  undo: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>`,
  redo: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>`,
print: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5 4v3H4a2 2 0 00-2 2v6a2 2 0 002 2h12a2 2 0 002-2V9a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm8 0H7v3h6V4zm0 8H7V9h6v3z" clip-rule="evenodd" /></svg>`,
  add: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" /></svg>`,
  edit: `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>`,
  chevronDown: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>`,
  delete: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>`,
  cart: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>`,
  close: `<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>`,
  share: `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342a3 3 0 110-2.684m0 2.684l6.632 3.316M6.632 10.658l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.368a3 3 0 105.367 2.684 3 3 0 00-5.367 2.684z" /></svg>`,
  warning: `<svg xmlns="http://www.w3.org/2000/svg" class="stock-warning-icon" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" /></svg>`,
  live: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 001.553.832l3-2a1 1 0 000-1.664l-3-2z" /></svg>`,
  eye: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542 7z" /></svg>`,
  eyeSlash: `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>`,
  expand: `<svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607ZM10.5 7.5v6m3-3h-6" /></svg>`,
};

const TAB = {
  Live: 'live_view',
  CustomerSummary: 'customer_summary',
  ProductSummary: 'product_summary',
  ManageCustomers: 'manage_customers',
  ManageProducts: 'manage_products',
  ManageStock: 'manage_stock',
};

const INITIAL_CSV_DATA = `customer_name,parcelSize,product_name,details,unit_price,quantity
ลูกค้า A,M,กางเกงยีนส์,ขากระบอก,1200.00,1
ลูกค้า B,S,ถุงเท้า,ข้อสั้น,150.00,2
ลูกค้า C,L,รองเท้าผ้าใบ,เบอร์ 42,2500.00,1
ลูกค้า A,M,เสื้อยืด,สีขาว,350.00,2
ลูกค้า C,L,เสื้อยืด,สีดำ,350.00,3`;

const LOCAL_STORAGE_KEY = 'csvOrderManagerData';
const SPEC_HELPERS_LOCAL_STORAGE_KEY = 'csvOrderManagerSpecHelpers';

const DEFAULT_SPEC_HELPERS = [
    { label: 'รอบอก', text: 'รอบอก: ', isCustom: false },
    { label: 'ความยาวเสื้อ', text: 'ความยาวเสื้อ: ', isCustom: false },
    { label: 'รอบแขน', text: 'รอบแขน: ', isCustom: false },
    { label: 'ความยาวแขน', text: 'ความยาวแขน: ', isCustom: false },
    { label: 'ใส่ได้ตั้งแต่', text: 'ใส่ได้ตั้งแต่: ', isCustom: false },
];

// --- STATE MANAGEMENT ---

let state = {
  orders: [],
  rawCsv: '',
  stock: {},
  productSpecs: {},
  productImages: {},
  history: [],
  redoHistory: [],
  activeTab: TAB.Live,
  liveProduct: { name: '', details: '', quantity: '1', unitPrice: '0' },
  selectedOrderIds: new Set(),
  selectedProductSummaryItems: new Set(),
  isCsvViewerOpen: false,
  isStockViewerOpen: false,
  isLiveDetailsVisible: false,
  isLiveImageModalOpen: false,
  editingOrder: null, // can be order object or null for new
  editingProduct: null, // product object
  editingProductImage: null, // { name: string }
  editingCustomer: null, // customer object
  editingStockProduct: null, // product object for stock adjustment
  addingStockVariantFrom: null, // product object to create variant from
  isAddingStockItem: false,
  printPreviewContent: null,
  confirmationModal: null,
  viewingImage: null,
  specHelpers: [],
  isAddingSpecHelper: false,
  deletingStockItemKey: null,
  editingPriceProduct: null,
  isAddingCustomer: false,
  liveViewActiveSubTab: 'allOrders',
};

function setState(newState, newOptions = {}) {
  const options = { render: true, save: false, history: false, ...newOptions };
  
  const oldState = { ...state };
  if (options.history) {
    const lastHistoryState = oldState.history.length > 0 ? oldState.history[oldState.history.length - 1] : null;
    if (!lastHistoryState || lastHistoryState.rawCsv !== oldState.rawCsv || JSON.stringify(lastHistoryState.stock) !== JSON.stringify(oldState.stock) || JSON.stringify(lastHistoryState.productSpecs) !== JSON.stringify(oldState.productSpecs)) {
        state.history = [...oldState.history, { orders: oldState.orders, rawCsv: oldState.rawCsv, stock: oldState.stock, productSpecs: oldState.productSpecs, productImages: oldState.productImages }];
        state.redoHistory = [];
    }
  }
  state = { ...state, ...newState };

  if (options.save) {
    try {
      const dataToSave = {
        rawCsv: state.rawCsv,
        stock: state.stock,
        productSpecs: state.productSpecs,
        // productImages are intentionally not saved to prevent storage quota errors.
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataToSave));

      if (state.specHelpers) {
        const customHelpers = state.specHelpers.filter(h => h.isCustom);
        localStorage.setItem(SPEC_HELPERS_LOCAL_STORAGE_KEY, JSON.stringify(customHelpers));
      }

    } catch (e) {
      console.error("Could not save to localStorage", e);
      if (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED') {
          alert('เกิดข้อผิดพลาดในการบันทึกข้อมูล เนื่องจากพื้นที่จัดเก็บเต็ม รูปภาพสินค้าจะไม่ถูกบันทึกอย่างถาวรเพื่อแก้ไขปัญหานี้');
      }
    }
  }

  if (options.render) {
    renderApp();
  }
}

// --- BUSINESS LOGIC ---

function getProductKey(product) {
    const details = (product.details || '').trim();
    // Ensure unitPrice is treated as a number with a fixed format
    const price = typeof product.unitPrice === 'number' ? product.unitPrice : parseFloat(product.unitPrice) || 0;
    return `${product.name.trim()}|${details}|${price.toFixed(2)}`;
}

function parseCsv(csvText) {
  if (!csvText || typeof csvText.trim() !== 'string' || !csvText.trim()) return [];
  const lines = csvText.trim().split('\n');
  const headerLine = lines.shift()?.trim();
  if (!headerLine) return [];
  const header = headerLine.split(',').map(h => h.trim());
  const dataLines = lines.filter(line => line.trim() !== headerLine && line.trim() !== '');

  const rawItems = dataLines.map((line) => {
    const values = line.split(',');
    const item = {};
    header.forEach((key, i) => {
      item[key] = values[i]?.trim() || '';
    });
    return item;
  });

  const groupedByCustomer = rawItems.reduce((acc, item, index) => {
    const customerName = item.customer_name;
    if (!customerName) return acc;

    if (!acc[customerName]) {
      acc[customerName] = {
        id: `customer-${encodeURIComponent(customerName)}`,
        customerName,
        parcelSize: item.parcelSize === '*' ? 'N/A' : item.parcelSize,
        products: [],
      };
    }
    
    const quantity = parseInt(item.quantity, 10);
    const unitPrice = parseFloat(item.unit_price);

    acc[customerName].products.push({
      id: `product-${Date.now()}-${index}`,
      name: item.product_name,
      details: item.details === '*' ? '' : item.details,
      quantity: isNaN(quantity) || item.quantity === '*' ? 1 : quantity,
      unitPrice: isNaN(unitPrice) ? 0 : unitPrice,
    });
    return acc;
  }, {});

  return Object.values(groupedByCustomer);
}

function generateStockCsv(stock) {
  const header = 'product_name,details,unit_price,stock_quantity';
  if (Object.keys(stock).length === 0) {
      return header;
  }
  const rows = Object.entries(stock).map(([key, quantity]) => {
    const [name, details, price] = key.split('|');
    return [
      name,
      details || '*', 
      parseFloat(price).toFixed(2),
      quantity
    ].join(',');
  });
  return [header, ...rows].join('\n');
}

function parseStockCsv(csvText) {
  const newStock = {};
  if (!csvText || typeof csvText.trim() !== 'string' || !csvText.trim()) return newStock;

  const lines = csvText.trim().split('\n');
  const headerLine = lines.shift()?.trim();
  if (!headerLine) return newStock;
  
  const header = headerLine.split(',').map(h => h.trim());
  
  const requiredHeaders = ['product_name', 'stock_quantity'];
  if (!requiredHeaders.every(h => header.includes(h))) {
      throw new Error(`Invalid CSV format. Header must contain '${requiredHeaders.join("' and '")}'.`);
  }
  
  const dataLines = lines.filter(line => line.trim() !== '' && line.trim() !== headerLine);

  dataLines.forEach(line => {
    const values = line.split(',');
    const item = {};
    header.forEach((key, i) => {
      item[key] = values[i]?.trim() || '';
    });

    const name = item.product_name;
    const detailsValue = item.details;
    const details = detailsValue === '*' ? '' : detailsValue;
    const unitPrice = parseFloat(item.unit_price) || 0;
    const quantity = parseInt(item.stock_quantity, 10);

    if (name && !isNaN(quantity)) {
      const productKey = `${name.trim()}|${(details || '').trim()}|${unitPrice.toFixed(2)}`;
      newStock[productKey] = quantity;
    }
  });
  return newStock;
}

function generateCsv(orders) {
  const header = 'customer_name,parcelSize,product_name,details,unit_price,quantity';
  const rows = orders.flatMap(order => 
    order.products.map(product => 
      [
        order.customerName,
        order.parcelSize,
        product.name,
        product.details || '*',
        product.unitPrice.toFixed(2),
        product.quantity
      ].join(',')
    )
  );
  return [header, ...rows].join('\n');
}

function getUniqueProducts() {
    const productMap = new Map();
    state.orders.forEach(order => {
      order.products.forEach(product => {
        const key = getProductKey(product);
        if (!productMap.has(key)) {
          productMap.set(key, { ...product, key });
        }
      });
    });
    return Array.from(productMap.values()).sort((a,b) => a.name.localeCompare(b.name, 'th'));
}

function getAllKnownProducts() {
    const productMap = new Map();

    // First, add all products from orders
    state.orders.forEach(order => {
      order.products.forEach(product => {
        const key = getProductKey(product);
        if (!productMap.has(key)) {
          productMap.set(key, { ...product, key });
        }
      });
    });

    // Then, add products that are only in stock
    Object.keys(state.stock).forEach(key => {
        if (!productMap.has(key)) {
            // Need to parse the key back into a product object
            const [name, details, unitPriceStr] = key.split('|');
            const unitPrice = parseFloat(unitPriceStr);
            productMap.set(key, {
                id: `stock-product-${key}`, // a generated ID
                name: name,
                details: details,
                unitPrice: unitPrice,
                quantity: 0, // quantity is irrelevant for the product definition
                key: key,
            });
        }
    });

    return Array.from(productMap.values()).sort((a,b) => a.name.localeCompare(b.name, 'th'));
}

function getUniqueCustomers() {
    const customerMap = new Map();
    state.orders.forEach(order => {
        if (!customerMap.has(order.customerName)) {
            customerMap.set(order.customerName, {
                name: order.customerName,
                parcelSize: order.parcelSize,
            });
        }
    });
    return Array.from(customerMap.values()).sort((a,b) => a.name.localeCompare(b.name, 'th'));
}

function calculateProductSales() {
    const sales = {};
    state.orders.forEach(order => {
        order.products.forEach(product => {
            const key = getProductKey(product);
            sales[key] = (sales[key] || 0) + product.quantity;
        });
    });
    return sales;
}

function handleUndo() {
  if (state.history.length === 0) return;
  const lastState = state.history[state.history.length - 1];
  const currentState = { orders: state.orders, rawCsv: state.rawCsv, stock: state.stock, productSpecs: state.productSpecs, productImages: state.productImages };
  
  setState({
    ...lastState,
    history: state.history.slice(0, -1),
    redoHistory: [currentState, ...state.redoHistory]
  }, { save: true });
}

function handleRedo() {
  if (state.redoHistory.length === 0) return;
  const nextState = state.redoHistory[0];
  const currentState = { orders: state.orders, rawCsv: state.rawCsv, stock: state.stock, productSpecs: state.productSpecs, productImages: state.productImages };

  setState({
    ...nextState,
    history: [...state.history, currentState],
    redoHistory: state.redoHistory.slice(1)
  }, { save: true });
}

function openPrintWindow(htmlContent, title, orders) {
    setState({ printPreviewContent: { html: htmlContent, title: title, orders: orders } });
}


// --- RENDERING ---

function renderApp() {
  const root = document.getElementById('root');
  const modalContainer = document.getElementById('modal-container');
  if (!root || !modalContainer) return;
  
  root.innerHTML = `
    <div class="container mx-auto p-4 sm:p-6 lg:p-8 font-sans">
      ${renderHeader()}
      <main class="mt-8">
        ${renderTabs()}
        <div class="mt-6" id="view-container">
          ${renderRawCsvViewer()}
          ${renderRawStockViewer()}
          <div id="tab-content"></div>
        </div>
      </main>
    </div>
  `;
  
  modalContainer.innerHTML = `
    ${state.editingOrder ? renderEditOrderModal() : ''}
    ${state.editingProduct ? renderEditProductModal() : ''}
    ${state.editingCustomer ? renderEditCustomerModal() : ''}
    ${state.editingStockProduct ? renderAdjustStockModal() : ''}
    ${state.addingStockVariantFrom ? renderAddStockVariantModal() : ''}
    ${state.isAddingStockItem ? renderAddStockModal() : ''}
    ${state.isAddingCustomer ? renderAddCustomerModal() : ''}
    ${state.printPreviewContent ? renderPrintPreviewModal() : ''}
    ${state.isLiveImageModalOpen ? renderLiveImageModal() : ''}
    ${state.editingProductImage ? renderEditImageModal() : ''}
    ${state.confirmationModal ? renderConfirmationModal() : ''}
    ${state.viewingImage ? renderImageViewerModal() : ''}
    ${state.isAddingSpecHelper ? renderAddSpecHelperModal() : ''}
    ${state.editingPriceProduct ? renderEditPriceModal() : ''}
  `;

  renderTabContent();

  if (state.printPreviewContent) {
    const iframe = document.getElementById('print-preview-iframe');
    if (iframe) {
        // Use document.write on a same-origin iframe to prevent cross-origin errors
        // that can occur with data URIs in some browsers, especially on mobile.
        iframe.onload = () => {
            if (iframe.contentWindow) {
                iframe.contentWindow.document.open();
                iframe.contentWindow.document.write(state.printPreviewContent.html);
                iframe.contentWindow.document.close();
            }
        };
        // Setting src to 'about:blank' ensures the iframe inherits the parent's origin.
        iframe.src = 'about:blank';
    }
  }
}

function renderHeader() {
  return `
    <header class="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-slate-200">
      <div class="flex items-center gap-3">
        ${ICONS.box}
        <h1 class="text-3xl font-bold text-slate-800">จัดการออเดอร์</h1>
        <span class="text-sm text-slate-400 font-normal">by samaphon</span>
      </div>
      <div class="flex items-center gap-3 mt-4 sm:mt-0">
        <input type="file" accept=".csv" id="file-upload" class="hidden" />
        <button data-action="upload-csv" class="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 transition">
          ${ICONS.upload} เลือกไฟล์ CSV
        </button>
        <button data-action="download-csv" class="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 transition">
          ${ICONS.download} ดาวน์โหลด CSV
        </button>
      </div>
    </header>
  `;
}

function renderTabs() {
  const tabItems = [
    { id: TAB.Live, label: 'ไลฟ์สด' },
    { id: TAB.CustomerSummary, label: 'สรุปออเดอร์ลูกค้า' },
    { id: TAB.ProductSummary, label: 'สรุปตามสินค้า' },
    { id: TAB.ManageCustomers, label: 'จัดการลูกค้า' },
    { id: TAB.ManageProducts, label: 'จัดการสินค้า' },
    { id: TAB.ManageStock, label: 'จัดการสต็อก' },
  ];
  return `
    <div class="bg-slate-100 p-1.5 rounded-xl flex flex-wrap items-center gap-2">
      ${tabItems.map(tab => `
        <button data-action="change-tab" data-tab-id="${tab.id}" class="flex-grow text-center px-4 py-2 rounded-lg font-semibold transition-colors duration-200 ${
          state.activeTab === tab.id ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:bg-slate-200'
        }">
          ${tab.label}
        </button>
      `).join('')}
    </div>
  `;
}

function renderRawCsvViewer() {
    const canShare = 'share' in navigator;
    return `
    <div class="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div data-action="toggle-csv-viewer" class="w-full flex justify-between items-center p-4 text-left font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer">
        <span>ข้อมูล CSV ดิบ (Live Sync)</span>
        <div class="flex items-center">
          ${canShare ? `
            <button data-action="share-csv" class="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors px-2 py-1 rounded-md hover:bg-slate-100 mr-2">
                ${ICONS.share} แชร์
            </button>
          ` : ''}
          <button data-action="upload-csv" class="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors px-2 py-1 rounded-md hover:bg-slate-100 mr-2">
              ${ICONS.upload.replace('h-5 w-5', 'h-4 w-4')} นำเข้า
          </button>
          <button data-action="clear-csv" class="text-sm font-medium text-red-600 hover:text-red-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mr-3 px-2 py-1 rounded-md hover:bg-red-50" ${!state.rawCsv ? 'disabled' : ''}>
            เคลียร์
          </button>
          <span class="transform transition-transform duration-200 ${state.isCsvViewerOpen ? 'rotate-180' : ''}">${ICONS.chevronDown}</span>
        </div>
      </div>
      ${state.isCsvViewerOpen ? `
        <div class="p-4 border-t border-slate-200">
          <textarea id="csv-textarea" class="w-full h-48 p-3 font-mono text-sm text-slate-900 bg-white border border-slate-300 rounded-md resize-y focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="วางข้อมูล CSV ของคุณที่นี่...">${state.rawCsv}</textarea>
        </div>
      ` : ''}
    </div>
  `;
}

function renderRawStockViewer() {
    const canShare = 'share' in navigator;
    return `
    <div class="mt-4 bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div data-action="toggle-stock-viewer" class="w-full flex justify-between items-center p-4 text-left font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer">
        <span>ข้อมูลสต็อกดิบ (Live Sync)</span>
        <div class="flex items-center flex-wrap gap-2">
            <input type="file" accept=".csv" id="stock-file-upload" class="hidden" />
            <input type="file" accept=".json" id="image-json-upload" class="hidden" />
            <button data-action="upload-stock-csv" class="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors px-2 py-1 rounded-md hover:bg-slate-100">
                ${ICONS.upload.replace('h-5 w-5', 'h-4 w-4')} นำเข้าสต็อก
            </button>
            <button data-action="upload-images" class="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors px-2 py-1 rounded-md hover:bg-slate-100">
                ${ICONS.upload.replace('h-5 w-5', 'h-4 w-4')} นำเข้ารูปภาพ
            </button>
             <button data-action="download-images" class="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors px-2 py-1 rounded-md hover:bg-slate-100">
                ${ICONS.download.replace('h-5 w-5', 'h-4 w-4')} ส่งออกรูปภาพ
            </button>
            ${canShare ? `
            <button data-action="share-stock-csv" class="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors px-2 py-1 rounded-md hover:bg-slate-100">
                ${ICONS.share} แชร์
            </button>
            ` : ''}
            <button data-action="clear-stock" class="text-sm font-medium text-red-600 hover:text-red-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed px-2 py-1 rounded-md hover:bg-red-50" ${Object.keys(state.stock).length === 0 ? 'disabled' : ''}>
                เคลียร์
            </button>
            <span class="transform transition-transform duration-200 ${state.isStockViewerOpen ? 'rotate-180' : ''}">${ICONS.chevronDown}</span>
        </div>
      </div>
      ${state.isStockViewerOpen ? `
        <div class="p-4 border-t border-slate-200">
          <textarea id="stock-csv-textarea" class="w-full h-48 p-3 font-mono text-sm text-slate-900 bg-white border border-slate-300 rounded-md resize-y focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="วางข้อมูลสต็อกในรูปแบบ CSV ที่นี่...">${generateStockCsv(state.stock)}</textarea>
        </div>
      ` : ''}
    </div>
  `;
}

function renderTabContent() {
    const container = document.getElementById('tab-content');
    if (!container) return;

    let content = '';
    switch (state.activeTab) {
        case TAB.Live:
            content = renderLiveView();
            break;
        case TAB.CustomerSummary:
            content = renderCustomerSummary();
            break;
        case TAB.ProductSummary:
            content = renderProductSummaryView();
            break;
        case TAB.ManageCustomers:
            content = renderManageCustomersView();
            break;
        case TAB.ManageProducts:
            content = renderManageProductsView();
            break;
        case TAB.ManageStock:
            content = renderManageStockView();
            break;
    }
    container.innerHTML = `<div class="mt-8">${content}</div>`;
    
    if (state.activeTab === TAB.Live) {
        updateLiveCustomerLists();
        updateLiveProductDetailsDisplay();
    }
}

// --- Live Tab ---
function renderLiveView() {
    const productForLive = state.liveProduct;
    const allProducts = getAllKnownProducts();
    const uniqueProductNames = Array.from(new Set(allProducts.map(p => p.name))).sort((a, b) => a.localeCompare(b, 'th'));
    const productSales = calculateProductSales();

    return `
        <div class="flex justify-between items-center mb-6">
            <h2 class="text-3xl font-bold text-slate-800">ไลฟ์สด</h2>
            <div class="flex items-center gap-3">
                <button data-action="undo" ${!state.history.length ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed">${ICONS.undo} Undo</button>
                <button data-action="redo" ${!state.redoHistory.length ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed">${ICONS.redo} Redo</button>
            </div>
        </div>
        <form id="live-order-form" class="space-y-8">
            <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-xl font-semibold text-slate-800">1. เลือกสินค้าที่จะ Live</h3>
                    <button type="button" data-action="toggle-live-details" class="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-800 transition rounded-lg px-3 py-1.5 hover:bg-slate-100">
                        ${state.isLiveDetailsVisible ? ICONS.eyeSlash : ICONS.eye}
                        <span>${state.isLiveDetailsVisible ? 'ซ่อนรูป/สเปค' : 'แสดงรูป/สเปค'}</span>
                    </button>
                </div>
                 <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="md:col-span-2">
                        <div id="modal-products-container" class="space-y-4">
                            ${renderModalProductItem(productForLive, 0, uniqueProductNames, true, productSales, true)}
                        </div>
                        <datalist id="product-list">${uniqueProductNames.map(name => `<option value="${name}"></option>`).join('')}</datalist>
                    </div>
                    <div class="md:col-span-1 ${!state.isLiveDetailsVisible ? 'hidden' : ''}">
                         <div class="group relative w-full h-48 bg-slate-100 rounded-lg flex items-stretch overflow-hidden border border-slate-200">
                            <button type="button" data-action="open-live-image-modal" class="absolute inset-0 z-10 bg-black bg-opacity-0 hover:bg-opacity-50 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" title="ขยาย">
                                ${ICONS.expand}
                            </button>
                            <div id="live-product-image-container" class="w-full flex-shrink-0 flex items-center justify-center p-1 transition-all duration-300">
                                <!-- Image will be populated by JS -->
                            </div>
                            <div id="live-product-spec-container" class="w-1/2 flex-grow p-3 border-l border-slate-200 overflow-y-auto bg-white" style="display: none;">
                                <p class="text-xs font-semibold text-slate-500 mb-1">สเปค:</p>
                                <p id="live-product-spec-display" class="text-sm text-slate-700 whitespace-pre-wrap"></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="text-xl font-semibold text-slate-800">2. รายชื่อลูกค้า</h3>
                        <button type="button" data-action="open-add-customer-modal" class="text-indigo-600 hover:text-indigo-800 p-1 rounded-full hover:bg-indigo-100 transition-colors" title="เพิ่มลูกค้าใหม่">
                            ${ICONS.add}
                        </button>
                    </div>
                    <div id="live-order-customer-lists" class="grid grid-cols-1 sm:grid-cols-2 gap-4 min-h-[200px]">
                        <div>
                            <h4 class="font-semibold text-slate-700 border-b pb-2 mb-2">ยังไม่สั่ง</h4>
                            <ul id="customers-not-ordered" class="text-sm text-slate-600 space-y-1 max-h-64 overflow-y-auto pr-2">
                                <!-- Populated by JS -->
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-semibold text-slate-700 border-b pb-2 mb-2">สั่งแล้ว</h4>
                            <ul id="customers-ordered" class="text-sm text-slate-600 space-y-1 max-h-64 overflow-y-auto pr-2">
                                <!-- Populated by JS -->
                            </ul>
                        </div>
                    </div>
                </div>

                <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col">
                    <h3 class="text-xl font-semibold text-slate-800 mb-4">3. สรุปข้อมูล</h3>
                    <div class="flex-shrink-0 border-b border-slate-200 mb-2">
                        <div class="flex items-center gap-2">
                            <button data-action="set-live-sub-tab" data-sub-tab="allOrders" class="px-3 py-1.5 text-sm font-semibold rounded-md ${state.liveViewActiveSubTab === 'allOrders' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-500 hover:bg-slate-100'} transition-colors">
                                รายการสั่งซื้อ
                            </button>
                            <button data-action="set-live-sub-tab" data-sub-tab="productSummary" class="px-3 py-1.5 text-sm font-semibold rounded-md ${state.liveViewActiveSubTab === 'productSummary' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-500 hover:bg-slate-100'} transition-colors">
                                สรุปตามสินค้า
                            </button>
                        </div>
                    </div>
                    <div class="live-sub-tab-content flex-grow overflow-y-auto pr-2" style="max-height: 240px;">
                        ${renderLiveSubTabView()}
                    </div>
                </div>
            </div>
        </form>
    `;
}

function renderLiveSubTabView() {
    if (state.liveViewActiveSubTab === 'productSummary') {
        const productSummary = {};

        // Aggregate all product sales
        state.orders.forEach(order => {
            order.products.forEach(product => {
                const productName = product.name.trim();
                if (!productName) return;

                if (!productSummary[productName]) {
                    productSummary[productName] = {
                        totalQuantity: 0,
                        variations: {}
                    };
                }

                const variationKey = getProductKey(product);
                if (!productSummary[productName].variations[variationKey]) {
                    productSummary[productName].variations[variationKey] = {
                        details: product.details,
                        unitPrice: product.unitPrice,
                        totalQty: 0,
                        customers: new Map()
                    };
                }
                
                const variation = productSummary[productName].variations[variationKey];
                
                productSummary[productName].totalQuantity += product.quantity;
                variation.totalQty += product.quantity;
                
                const currentQty = variation.customers.get(order.customerName) || 0;
                variation.customers.set(order.customerName, currentQty + product.quantity);
            });
        });

        if (Object.keys(productSummary).length === 0) {
            return `<p class="text-slate-400 text-center py-4">ยังไม่มีใครสั่งซื้อสินค้า</p>`;
        }

        const sortedProductNames = Object.keys(productSummary).sort((a, b) => a.localeCompare(b, 'th'));

        // Render the summary
        const allProductsHtml = sortedProductNames.map(productName => {
            const productData = productSummary[productName];
            const sortedVariationKeys = Object.keys(productData.variations).sort((a, b) => {
                const detailsA = productData.variations[a].details || '';
                const detailsB = productData.variations[b].details || '';
                return detailsA.localeCompare(detailsB, 'th');
            });

            const variationsHtml = sortedVariationKeys.map(key => {
                const variation = productData.variations[key];
                const customerListHtml = [...variation.customers.entries()]
                    .sort((a, b) => a[0].localeCompare(b[0], 'th'))
                    .map(([name, qty]) => `
                        <div class="flex justify-between items-center text-sm py-1 px-3 hover:bg-slate-50 rounded">
                            <span class="text-slate-700">${name}</span>
                            <span class="text-slate-500">จำนวน: <span class="font-semibold text-slate-800">${qty}</span></span>
                        </div>
                    `).join('');

                return `
                    <div class="py-3">
                        <div class="flex justify-between items-center mb-1 px-1">
                            <h5 class="font-semibold text-slate-800">
                                ${productName}
                                <span class="text-slate-600 font-normal ml-2">${variation.details || ''}</span>
                            </h5>
                            <span class="text-sm font-bold text-indigo-600 shrink-0 ml-4">รวม: ${variation.totalQty} ชิ้น</span>
                        </div>
                        <div class="space-y-0.5 mt-2">
                            ${customerListHtml}
                        </div>
                    </div>
                `;
            }).join('');
            
            return `
                <div class="bg-white rounded-lg p-2 mb-4 border border-slate-200 shadow-sm">
                     <h4 class="text-md font-bold text-indigo-600 p-2 border-b border-slate-200">${productName} - ยอดรวมทั้งหมด: ${productData.totalQuantity} ชิ้น</h4>
                     <div class="space-y-0 divide-y divide-slate-200">
                        ${variationsHtml}
                     </div>
                </div>
            `;

        }).join('');


        return `<div class="p-1">${allProductsHtml}</div>`;
    } else { // 'allOrders'
        if (state.orders.length === 0) {
            return `<p class="text-slate-400 text-center py-4">ยังไม่มีออเดอร์</p>`;
        }
        return `
            <div id="live-all-orders-list" class="space-y-2">
            ${[...state.orders].reverse().map(order => `
                <div class="flex justify-between items-center p-2 hover:bg-slate-100 rounded-md transition-colors">
                    <div>
                        <div class="font-semibold text-slate-800">${order.customerName}</div>
                        <div class="text-xs text-slate-500">${order.products.reduce((acc, p) => acc + p.quantity, 0)} ชิ้น, ${order.products.length} รายการ</div>
                    </div>
                    <button type="button" data-action="open-edit-order" data-order-id="${order.id}" class="flex items-center gap-1 text-sm text-indigo-600 font-semibold hover:text-indigo-800 transition">
                        ${ICONS.edit} แก้ไข
                    </button>
                </div>
            `).join('')}
            </div>
        `;
    }
}

// --- Customer Summary Tab ---
function renderCustomerSummary() {
    const isAllSelected = state.orders.length > 0 && state.selectedOrderIds.size === state.orders.length;
    const productSales = calculateProductSales();
    return `
        <div class="flex justify-between items-center mb-6">
            <div class="flex items-center gap-4">
                <h2 class="text-3xl font-bold text-slate-800">สรุปออเดอร์ลูกค้า</h2>
                <div class="flex items-center gap-3">
                    <button data-action="undo" ${state.history.length === 0 ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed">
                        ${ICONS.undo} Undo
                    </button>
                    <button data-action="redo" ${state.redoHistory.length === 0 ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed">
                        ${ICONS.redo} Redo
                    </button>
                </div>
            </div>
        </div>
        <div class="flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
            <div class="flex items-center gap-4">
                <div class="flex items-center">
                    <div class="relative flex items-center justify-center h-5 w-5">
                        <input id="select-all-orders" type="checkbox" class="sr-only peer" ${isAllSelected ? 'checked' : ''} ${state.orders.length === 0 ? 'disabled' : ''}>
                        <label for="select-all-orders" class="absolute top-0 left-0 h-5 w-5 rounded border-2 transition-colors ${state.orders.length === 0 ? 'bg-slate-100 border-slate-200' : 'bg-white border-slate-300 hover:border-slate-400 peer-checked:border-slate-500 cursor-pointer'}" aria-hidden="true"></label>
                        <span class="absolute text-slate-600 opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none">${ICONS.check}</span>
                    </div>
                    <label for="select-all-orders" class="ml-3 text-sm font-medium text-slate-700 ${state.orders.length > 0 ? 'cursor-pointer' : 'cursor-default'}">
                        ${isAllSelected ? 'ยกเลิกการเลือกทั้งหมด' : 'เลือกทั้งหมด'} (${state.selectedOrderIds.size}/${state.orders.length})
                    </label>
                </div>
            </div>
            <div class="flex items-center gap-3">
                <button data-action="print-selected-orders" ${state.selectedOrderIds.size === 0 ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-200 transition disabled:opacity-50 disabled:cursor-not-allowed">
                    ${ICONS.print} พิมพ์รายการที่เลือก
                </button>
                <button data-action="open-edit-order" data-order-id="new" class="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition">
                    ${ICONS.add} สร้างออเดอร์ใหม่
                </button>
            </div>
        </div>
        <div class="space-y-6">
            ${state.orders.map(order => renderCustomerOrderCard(order, productSales)).join('')}
        </div>
    `;
}

function renderCustomerOrderCard(order, productSales) {
    const isSelected = state.selectedOrderIds.has(order.id);
    const total = order.products.reduce((sum, p) => sum + (p.unitPrice * p.quantity), 0);
    return `
        <div class="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-200 ${isSelected ? 'shadow-lg ring-2 ring-indigo-500' : 'hover:shadow-lg'}">
            <div class="flex items-start p-6">
                <div class="flex-shrink-0 pt-2">
                    <label class="relative flex items-center justify-center h-5 w-5 cursor-pointer group">
                        <input type="checkbox" data-action="toggle-order-selection" data-order-id="${order.id}" class="sr-only peer" ${isSelected ? 'checked' : ''}>
                        <span class="absolute top-0 left-0 h-5 w-5 rounded bg-white border-2 border-slate-300 group-hover:border-slate-400 peer-checked:border-slate-500 transition-colors" aria-hidden="true"></span>
                        <span class="absolute text-slate-600 opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none">${ICONS.check}</span>
                    </label>
                </div>
                <div class="ml-5 flex-grow">
                    <div class="flex justify-between items-start">
                        <div>
                            <h3 class="text-2xl font-bold text-indigo-600">${order.customerName}</h3>
                            <p class="text-sm text-slate-500 mt-1">Parcel Size: ${order.parcelSize}</p>
                        </div>
                        <div class="flex items-center gap-4">
                            <button data-action="print-order" data-order-id="${order.id}" class="flex items-center gap-2 text-sm text-slate-600 font-semibold hover:text-slate-800 transition">
                                ${ICONS.print} ปริ้น
                            </button>
                            <button data-action="open-edit-order" data-order-id="${order.id}" class="flex items-center gap-2 text-sm text-indigo-600 font-semibold hover:text-indigo-800 transition">
                                ${ICONS.edit} แก้ไข
                            </button>
                        </div>
                    </div>
                    <div class="mt-6 flow-root">
                        <table class="min-w-full divide-y divide-slate-200 table-fixed">
                             <colgroup>
                                <col style="width: 50%;">
                                <col style="width: 15%;">
                                <col style="width: 15%;">
                                <col style="width: 20%;">
                            </colgroup>
                            <thead class="bg-slate-50">
                                <tr>
                                    <th class="py-3.5 pl-6 pr-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Product</th>
                                    <th class="px-3 py-3.5 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Qty</th>
                                    <th class="px-3 py-3.5 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Unit Price</th>
                                    <th class="pl-3 pr-6 py-3.5 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Subtotal</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-200 bg-white">
                                ${order.products.map(p => {
                                    const productKey = getProductKey(p);
                                    const soldQty = productSales[productKey] || 0;
                                    const managedStock = state.stock[productKey] ?? 0;
                                    const remainingQty = managedStock - soldQty;
                                    const hasEnoughStock = remainingQty >= 0;
                                    const imageSrc = state.productImages[p.name];
                                    let imageHtml;
                                    if (imageSrc) {
                                        imageHtml = `
                                            <button 
                                                type="button"
                                                data-action="view-image" 
                                                data-image-src="${imageSrc}"
                                                data-product-name="${p.name}"
                                                class="h-10 w-10 flex-shrink-0 rounded-md bg-slate-100 border overflow-hidden group focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                                aria-label="View larger image for ${p.name}"
                                            >
                                                <img src="${imageSrc}" alt="${p.name}" class="h-full w-full object-cover transition-transform group-hover:scale-110 duration-200">
                                            </button>
                                        `;
                                    } else {
                                        imageHtml = `
                                            <div class="h-10 w-10 flex-shrink-0 rounded-md bg-slate-100 border flex items-center justify-center">
                                                <svg class="h-6 w-6 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                                            </div>
                                        `;
                                    }

                                    return `
                                    <tr>
                                        <td class="py-4 pl-6 pr-3 text-sm">
                                            <div class="flex items-center gap-3">
                                                ${imageHtml}
                                                <div>
                                                    <div class="font-medium text-slate-900 flex items-center">
                                                        ${p.name}
                                                        ${!hasEnoughStock ? `<span title="Insufficient stock! Remaining: ${remainingQty}">${ICONS.warning}</span>` : ''}
                                                    </div>
                                                    <div class="text-slate-500 ${p.details && p.details.includes('(PreOrder)') ? 'text-red-600 font-semibold' : ''}">${p.details}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td class="whitespace-nowrap px-3 py-4 text-sm text-slate-500 text-center">${p.quantity}</td>
                                        <td class="whitespace-nowrap px-3 py-4 text-sm text-slate-500 text-right">${p.unitPrice.toFixed(2)}</td>
                                        <td class="whitespace-nowrap pl-3 pr-6 py-4 text-sm font-medium text-slate-700 text-right">${(p.quantity * p.unitPrice).toFixed(2)}</td>
                                    </tr>
                                `}).join('')}
                            </tbody>
                            <tfoot class="bg-slate-50">
                                <tr>
                                    <th colspan="3" class="py-3 pl-6 pr-3 text-right text-sm font-semibold text-slate-700">Total</th>
                                    <td class="pl-3 pr-6 py-3 text-right text-sm font-semibold text-slate-900">${total.toFixed(2)}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// --- Product Summary Tab ---
function renderProductSummaryView() {
    const productSummary = calculateProductSummary();

    const totalSelectableItems = Object.values(productSummary).reduce((total, productData) => {
        return total + Object.values(productData.variations).reduce((subTotal, variationData) => {
            return subTotal + variationData.customers.length;
        }, 0);
    }, 0);
    
    const isAllSelected = totalSelectableItems > 0 && state.selectedProductSummaryItems.size === totalSelectableItems;
    const sortedProductNames = Object.keys(productSummary).sort((a, b) => a.localeCompare(b, 'th'));

    const header = `
        <div class="flex justify-between items-center mb-6">
            <h2 class="text-3xl font-bold text-slate-800">สรุปตามสินค้า</h2>
            <div class="flex items-center gap-3">
                <button data-action="undo" ${!state.history.length ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed">${ICONS.undo} Undo</button>
                <button data-action="redo" ${!state.redoHistory.length ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed">${ICONS.redo} Redo</button>
            </div>
        </div>
    `;

    if (sortedProductNames.length === 0) {
        return `${header}
            <div class="text-center py-12 text-slate-500 bg-white rounded-xl shadow-md">
                <h2 class="text-2xl font-bold">ไม่มีข้อมูลสินค้า</h2>
                <p class="mt-2">อัปโหลดไฟล์ CSV หรือเพิ่มออเดอร์เพื่อดูสรุปตามสินค้า</p>
            </div>`;
    }

    return `
        ${header}
        <div class="flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
            <div class="flex items-center gap-4">
                <div class="flex items-center">
                    <div class="relative flex items-center justify-center h-5 w-5">
                        <input id="select-all-product-items" type="checkbox" class="sr-only peer" ${isAllSelected ? 'checked' : ''} ${totalSelectableItems === 0 ? 'disabled' : ''}>
                        <label for="select-all-product-items" class="absolute top-0 left-0 h-5 w-5 rounded border-2 transition-colors ${totalSelectableItems === 0 ? 'bg-slate-100 border-slate-200' : 'bg-white border-slate-300 hover:border-slate-400 peer-checked:border-slate-500 cursor-pointer'}" aria-hidden="true"></label>
                        <span class="absolute text-slate-600 opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none">${ICONS.check}</span>
                    </div>
                    <label for="select-all-product-items" class="ml-3 text-sm font-medium text-slate-700 ${totalSelectableItems > 0 ? 'cursor-pointer' : 'cursor-default'}">
                        ${isAllSelected ? 'ยกเลิกการเลือก' : 'เลือกทั้งหมด'} (${state.selectedProductSummaryItems.size}/${totalSelectableItems})
                    </label>
                </div>
            </div>
            <div class="flex items-center gap-3">
                <button data-action="print-all-selected-slips" ${state.selectedProductSummaryItems.size === 0 ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-200 transition disabled:opacity-50 disabled:cursor-not-allowed">${ICONS.print} พิมพ์รายการที่เลือก</button>
                <button data-action="download-selected-csv" ${state.selectedProductSummaryItems.size === 0 ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-200 transition disabled:opacity-50 disabled:cursor-not-allowed">${ICONS.download} ดาวน์โหลด CSV ที่เลือก</button>
            </div>
        </div>

        <div class="space-y-6">
            ${sortedProductNames.map(productName => {
                const productData = productSummary[productName];
                const sortedVariations = Object.keys(productData.variations).sort((a, b) => a.localeCompare(b, 'th'));
                const imageSrc = state.productImages[productName];
                let imageHtml;
                if (imageSrc) {
                    imageHtml = `
                        <button 
                            type="button"
                            data-action="view-image" 
                            data-image-src="${imageSrc}"
                            data-product-name="${productName}"
                            class="h-16 w-16 flex-shrink-0 rounded-lg bg-slate-100 border overflow-hidden group focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            aria-label="View larger image for ${productName}"
                        >
                            <img src="${imageSrc}" alt="${productName}" class="h-full w-full object-cover transition-transform group-hover:scale-110 duration-200">
                        </button>
                    `;
                } else {
                    imageHtml = `
                        <div class="h-16 w-16 flex-shrink-0 rounded-lg bg-slate-100 border flex items-center justify-center">
                            <svg class="h-8 w-8 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                        </div>
                    `;
                }
                
                return `
                    <div class="bg-white rounded-xl shadow-md overflow-hidden transition-shadow hover:shadow-lg">
                        <div class="p-6">
                            <div class="flex justify-between items-start gap-4">
                                <div class="flex items-start gap-4">
                                    ${imageHtml}
                                    <div>
                                        <h3 class="text-xl font-bold text-indigo-600">${productName}</h3>
                                        <p class="text-sm text-slate-600 font-semibold mt-1">Total Quantity: <span class="text-slate-900 font-bold">${productData.totalQuantity}</span></p>
                                    </div>
                                </div>
                                <button data-action="print-product-summary" data-product-name="${productName}" class="flex items-center gap-2 px-3 py-1.5 bg-indigo-100 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-200 text-sm shrink-0">${ICONS.print} พิมพ์</button>
                            </div>
                            <div class="mt-4">
                                ${sortedVariations.map((variationName, index) => {
                                    const variationData = productData.variations[variationName];
                                    return `
                                        <div class="py-4 ${index > 0 ? 'border-t border-slate-200' : ''}">
                                            <div class="flex justify-between items-start">
                                                <h4 class="text-md font-semibold text-slate-700">${variationName}</h4>
                                                <p class="text-sm text-slate-500 text-right shrink-0 ml-4">Subtotal: <span class="font-medium text-slate-700">${variationData.subtotal}</span></p>
                                            </div>
                                            <div class="mt-2 pl-2 space-y-1">
                                                ${variationData.customers.map((customer, custIndex) => {
                                                    const key = `${productName}|${variationName}|${customer.customerName}|${custIndex}`;
                                                    const isSelected = state.selectedProductSummaryItems.has(key);
                                                    return `
                                                        <div class="flex items-center text-sm text-slate-600">
                                                            <label for="${key}" class="relative flex items-center justify-center h-5 w-5 mr-3 cursor-pointer group shrink-0">
                                                                <input id="${key}" type="checkbox" data-action="toggle-product-summary-item" data-key="${key}" class="sr-only peer" ${isSelected ? 'checked' : ''}>
                                                                <span class="absolute top-0 left-0 h-5 w-5 rounded bg-white border-2 border-slate-300 group-hover:border-slate-400 peer-checked:border-slate-500 transition-colors" aria-hidden="true"></span>
                                                                <span class="absolute text-slate-600 opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none">${ICONS.check}</span>
                                                            </label>
                                                            <label for="${key}" class="cursor-pointer select-none">${customer.customerName} - Qty: ${customer.quantity}</label>
                                                        </div>`;
                                                }).join('')}
                                            </div>
                                        </div>`;
                                }).join('')}
                            </div>
                        </div>
                    </div>`;
            }).join('')}
        </div>
    `;
}

// --- Manage Customers Tab ---
function renderManageCustomersView() {
    const uniqueCustomers = getUniqueCustomers();
    const header = `
        <div class="flex justify-between items-center mb-6">
            <h2 class="text-3xl font-bold text-slate-800">จัดการลูกค้า</h2>
            <div class="flex items-center gap-3">
                <button data-action="undo" ${!state.history.length ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed">${ICONS.undo} Undo</button>
                <button data-action="redo" ${!state.redoHistory.length ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed">${ICONS.redo} Redo</button>
            </div>
        </div>`;

    if (uniqueCustomers.length === 0) {
        return `${header}
            <div class="py-12 text-center bg-white rounded-xl shadow-md">
                <h2 class="text-2xl font-bold text-slate-700">ไม่มีข้อมูลลูกค้า</h2>
                <p class="text-slate-500 mt-2">อัปโหลดไฟล์ CSV หรือสร้างออเดอร์เพื่อดูรายการลูกค้า</p>
            </div>`;
    }

    return `
        ${header}
        <div class="bg-white rounded-xl shadow-md overflow-hidden">
            <table class="min-w-full divide-y divide-slate-200">
                <thead class="bg-slate-50">
                    <tr>
                        <th class="py-3.5 pl-6 pr-3 text-left text-sm font-semibold text-slate-600">ชื่อลูกค้า</th>
                        <th class="px-3 py-3.5 text-center text-sm font-semibold text-slate-600">Parcel Size</th>
                        <th class="relative py-3.5 pl-3 pr-6"><span class="sr-only">การดำเนินการ</span></th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 bg-white">
                    ${uniqueCustomers.map(customer => `
                        <tr>
                            <td class="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-slate-900">${customer.name}</td>
                            <td class="whitespace-nowrap px-3 py-4 text-sm text-slate-500 text-center">${customer.parcelSize || '-'}</td>
                            <td class="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                                <div class="flex justify-end items-center gap-x-4">
                                    <button data-action="open-edit-customer" data-customer-name="${customer.name}" class="flex items-center gap-1 text-indigo-600 hover:text-indigo-900">${ICONS.edit} แก้ไข</button>
                                    <button data-action="delete-customer" data-customer-name="${customer.name}" class="text-red-500 hover:text-red-700" title="ลบลูกค้า">${ICONS.delete.replace('h-5 w-5', 'h-4 w-4')}</button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>`;
}

// --- Manage Products Tab ---
function renderManageProductsView() {
    const uniqueProducts = getAllKnownProducts();
    const header = `
        <div class="flex justify-between items-center mb-6">
            <h2 class="text-3xl font-bold text-slate-800">จัดการสินค้า</h2>
            <div class="flex items-center gap-3">
                <button data-action="undo" ${!state.history.length ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed">${ICONS.undo} Undo</button>
                <button data-action="redo" ${!state.redoHistory.length ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed">${ICONS.redo} Redo</button>
            </div>
        </div>`;

    if (uniqueProducts.length === 0) {
        return `${header}
            <div class="py-12 text-center bg-white rounded-xl shadow-md">
                <h2 class="text-2xl font-bold text-slate-700">ไม่มีข้อมูลสินค้า</h2>
                <p class="text-slate-500 mt-2">อัปโหลดไฟล์ CSV หรือสร้างออเดอร์เพื่อดูรายการสินค้า</p>
            </div>`;
    }

    return `
        ${header}
        <div class="bg-white rounded-xl shadow-md overflow-hidden">
            <table class="min-w-full divide-y divide-slate-200">
                <thead class="bg-slate-50">
                    <tr>
                        <th class="py-3.5 pl-6 pr-3 text-left text-sm font-semibold text-slate-600">ชื่อสินค้า</th>
                        <th class="px-3 py-3.5 text-left text-sm font-semibold text-slate-600">รายละเอียด</th>
                        <th class="pl-3 pr-6 py-3.5 text-right text-sm font-semibold text-slate-600">ราคาต่อหน่วย</th>
                        <th class="relative py-3.5 pl-3 pr-6"><span class="sr-only">การดำเนินการ</span></th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 bg-white">
                    ${uniqueProducts.map(product => `
                        <tr>
                            <td class="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-slate-900">${product.name}</td>
                            <td class="whitespace-nowrap px-3 py-4 text-sm ${product.details && product.details.includes('(PreOrder)') ? 'text-red-600 font-semibold' : 'text-slate-500'}">${product.details || '-'}</td>
                            <td class="whitespace-nowrap pl-3 pr-6 py-4 text-sm text-slate-500 text-right">${product.unitPrice.toFixed(2)}</td>
                            <td class="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                                <button data-action="open-edit-product" data-product-id="${product.id}" class="flex items-center gap-1 text-indigo-600 hover:text-indigo-900">${ICONS.edit} แก้ไข</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>`;
}

// --- Manage Stock Tab ---
function renderManageStockView() {
    const uniqueProducts = getAllKnownProducts();
    const productSales = calculateProductSales();
    const header = `
        <div class="flex justify-between items-center mb-6">
            <h2 class="text-3xl font-bold text-slate-800">จัดการสต็อกสินค้า</h2>
            <div class="flex items-center gap-3">
                <button data-action="undo" ${!state.history.length ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed">${ICONS.undo} Undo</button>
                <button data-action="redo" ${!state.redoHistory.length ? 'disabled' : ''} class="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed">${ICONS.redo} Redo</button>
                <button data-action="open-add-stock-modal" class="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition">
                    ${ICONS.add} สร้างสต๊อคสินค้าใหม่
                </button>
            </div>
        </div>`;

    if (uniqueProducts.length === 0) {
        return `${header}
            <div class="py-12 text-center bg-white rounded-xl shadow-md">
                <h2 class="text-2xl font-bold text-slate-700">ไม่มีข้อมูลสินค้า</h2>
                <p class="text-slate-500 mt-2">อัปโหลดไฟล์ CSV หรือสร้างออเดอร์เพื่อดูรายการสินค้า</p>
            </div>`;
    }

    return `
        ${header}
        <div class="bg-white rounded-xl shadow-md overflow-hidden">
            <table class="min-w-full divide-y divide-slate-200">
                <thead class="bg-slate-50">
                    <tr>
                        <th class="py-3.5 pl-6 pr-3 text-left text-sm font-semibold text-slate-600 w-1/3">สินค้า</th>
                        <th class="py-3.5 px-2 text-center text-sm font-semibold text-slate-600"><span class="sr-only">เพิ่มตัวเลือก</span></th>
                        <th class="px-3 py-3.5 text-right text-sm font-semibold text-slate-600">ราคา</th>
                        <th class="px-3 py-3.5 text-center text-sm font-semibold text-slate-600">สต๊อค</th>
                        <th class="px-3 py-3.5 text-center text-sm font-semibold text-slate-600">ขายไป</th>
                        <th class="px-3 py-3.5 text-center text-sm font-semibold text-slate-600">คงเหลือ</th>
                        <th class="relative py-3.5 pl-3 pr-6 text-center text-sm font-semibold text-slate-600">Actions</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 bg-white">
                    ${uniqueProducts.map(product => {
                        const productKey = getProductKey(product);
                        const isDeleting = productKey === state.deletingStockItemKey;
                        const soldQty = productSales[productKey] || 0;
                        const managedStock = state.stock[productKey] ?? 0;
                        const remainingQty = managedStock - soldQty;
                        const imageSrc = state.productImages[product.name];

                        let remainingQtyClass = 'text-green-600';
                        if (remainingQty < 0) {
                            remainingQtyClass = 'text-red-600'; // Red for negative
                        } else if (remainingQty === 0) {
                            remainingQtyClass = 'text-yellow-600'; // Yellow for zero
                        }

                        const imageHtml = `
                        <div 
                            class="relative h-10 w-10 flex-shrink-0 rounded-md group cursor-pointer"
                            data-action="open-edit-image"
                            data-product-name="${product.name}"
                            title="แก้ไขรูปภาพสำหรับ ${product.name}"
                        >
                            ${imageSrc
                            ? `<img src="${imageSrc}" alt="${product.name}" class="h-full w-full rounded-md object-cover">`
                            : `<div class="h-full w-full rounded-md bg-slate-100 flex items-center justify-center text-slate-400">
                                <svg class="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                                </div>`
                            }
                            <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 rounded-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100">
                            ${ICONS.edit.replace('h-4 w-4', 'h-5 w-5')}
                            </div>
                        </div>`;
                        
                        return `
                        <tr class="${isDeleting ? 'deleting' : ''}">
                            <td class="py-4 pl-6 pr-3 text-sm">
                                <div class="flex items-center gap-4">
                                    ${imageHtml}
                                    <div 
                                        class="cursor-pointer hover:bg-slate-50 p-1 rounded-md transition-colors flex-grow"
                                        data-action="open-edit-product"
                                        data-product-key="${productKey}"
                                        title="Click to edit product details"
                                    >
                                        <div class="font-medium text-slate-900">${product.name}</div>
                                        <div class="text-slate-500 ${product.details && product.details.includes('(PreOrder)') ? 'text-red-600 font-semibold' : ''}">${product.details || '-'}</div>
                                    </div>
                                </div>
                            </td>
                            <td class="whitespace-nowrap py-4 px-2 text-center">
                                <button
                                    data-action="open-add-stock-variant"
                                    data-product-key="${productKey}"
                                    class="text-indigo-600 hover:text-indigo-900 p-1 rounded-full hover:bg-indigo-100 transition-colors"
                                    title="เพิ่มสต็อกสินค้าใหม่จากรายการนี้"
                                >
                                    ${ICONS.add}
                                </button>
                            </td>
                            <td class="whitespace-nowrap px-3 py-4 text-sm text-slate-500 text-right">
                                <div
                                    class="cursor-pointer hover:bg-slate-100 rounded-md p-1 transition-colors"
                                    data-action="open-edit-price-modal"
                                    data-product-key="${productKey}"
                                    title="Click to edit price"
                                >
                                    ${product.unitPrice.toFixed(2)}
                                </div>
                            </td>
                            <td 
                                class="whitespace-nowrap px-3 py-4 text-sm font-semibold text-indigo-600 text-center cursor-pointer hover:bg-slate-100 transition-colors"
                                data-action="open-adjust-stock" 
                                data-product-key="${productKey}"
                                title="คลิกเพื่อแก้ไขสต็อก"
                            >
                                <span class="border-b-2 border-dotted border-slate-400 hover:border-indigo-600 pb-1">${managedStock}</span>
                            </td>
                            <td class="whitespace-nowrap px-3 py-4 text-sm text-slate-500 text-center">${soldQty}</td>
                            <td class="whitespace-nowrap px-3 py-4 text-sm text-center">
                                <span class="font-bold ${remainingQtyClass}">${remainingQty}</span>
                            </td>
                            <td class="whitespace-nowrap py-4 pl-3 pr-6 text-center">
                                <div class="flex items-center justify-center gap-2">
                                    <button
                                        data-action="delete-stock-item"
                                        data-product-key="${productKey}"
                                        class="text-red-600 hover:text-red-900 p-1 rounded-full hover:bg-red-100 transition-colors"
                                        title="ลบสต๊อกสินค้านี้"
                                    >
                                        ${ICONS.delete}
                                    </button>
                                </div>
                            </td>
                        </tr>
                    `}).join('')}
                </tbody>
            </table>
        </div>`;
}

// --- MODALS ---
function renderEditOrderModal() {
    const order = state.editingOrder;
    const isNew = !order.id;
    const allProducts = getAllKnownProducts();
    const uniqueProductNames = Array.from(new Set(allProducts.map(p => p.name))).sort((a, b) => a.localeCompare(b, 'th'));
    const productSales = calculateProductSales();
    const uniqueCustomers = getUniqueCustomers();

    return `
    <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        <div class="flex justify-between items-center p-6 border-b border-slate-200">
          <h2 class="text-2xl font-bold text-slate-800">${isNew ? 'สร้างออเดอร์ใหม่' : 'แก้ไขออเดอร์'}</h2>
          <button data-action="close-modal" class="text-slate-400 hover:text-slate-600">${ICONS.close}</button>
        </div>
        <form id="edit-order-form" class="flex-grow overflow-y-auto p-6 space-y-6">
          <input type="hidden" name="id" value="${order.id || ''}" />
          <div>
            <h3 class="text-lg font-semibold text-slate-800 mb-2">ลูกค้า</h3>
            <div class="grid grid-cols-12 gap-3 items-end p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div class="col-span-12 sm:col-span-5">
                    <label class="block text-xs font-medium text-slate-600">ชื่อลูกค้า</label>
                    <input list="customer-list" type="text" name="customerName" value="${order.customerName || ''}" class="mt-1 w-full px-3 py-2 text-sm bg-white text-slate-900 border border-slate-300 rounded-md shadow-sm h-10" required autocomplete="off" placeholder="เลือกหรือพิมพ์ชื่อลูกค้า..." />
                    <datalist id="customer-list">
                        ${uniqueCustomers.map(c => `<option value="${c.name}">${c.name}</option>`).join('')}
                    </datalist>
                </div>
                <div class="col-span-12 sm:col-span-5">
                    <label class="block text-xs font-medium text-slate-600">Parcel Size</label>
                    <input type="text" name="parcelSize" value="${order.parcelSize || ''}" class="mt-1 w-full px-3 py-2 text-sm bg-white text-slate-900 border border-slate-300 rounded-md shadow-sm h-10" />
                </div>
                <div class="col-span-12 sm:col-span-2 flex justify-end">
                    ${!isNew ? `<button type="button" data-action="delete-order" data-order-id="${order.id}" class="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-100">${ICONS.delete}</button>` : ''}
                </div>
            </div>
          </div>
          <div>
            <h3 class="text-lg font-semibold text-slate-800 mb-2">สินค้า</h3>
            <div id="modal-products-container" class="space-y-4">
              ${(order.products || []).map((p, i) => renderModalProductItem(p, i, uniqueProductNames, false, productSales)).join('')}
            </div>
            <datalist id="product-list">${uniqueProductNames.map(name => `<option value="${name}"></option>`).join('')}</datalist>
            <div class="mt-4 flex items-center gap-4">
                <button type="button" data-action="add-modal-product" data-is-select="false" class="flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800">${ICONS.add} พิมพ์เพิ่มสินค้า</button>
                <button type="button" data-action="add-modal-product" data-is-select="true" class="flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800">${ICONS.add} เลือกเพิ่มสินค้า</button>
                <button type="button" data-action="add-modal-product" data-is-preorder="true" class="flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800">${ICONS.add} เพิ่มสินค้า(PreOrder)</button>
            </div>
          </div>
        </form>
        <div class="flex justify-end gap-3 p-6 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
          <button type="button" data-action="close-modal" class="px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50">ยกเลิก</button>
          <button type="button" data-action="save-order" class="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700">บันทึก</button>
        </div>
      </div>
    </div>`;
}

function renderModalProductItem(product, index, uniqueProductNames, isSelect = false, productSales, isLiveMode = false) {
    const allProducts = getAllKnownProducts();
    const productDetailsMap = allProducts.reduce((acc, p) => {
        if (!acc[p.name]) {
            acc[p.name] = [];
        }
        if (p.details) {
            acc[p.name].push(p.details);
        }
        return acc;
    }, {});

    const nameInput = isSelect
        ? `<select name="products[${index}][name]" class="mt-1 w-full px-3 py-2 text-sm bg-white text-slate-900 border border-slate-300 rounded-md shadow-sm h-10" required>
            <option value="" disabled ${!product.name ? 'selected' : ''}>-- เลือกสินค้า --</option>
            ${uniqueProductNames.map(name => `<option value="${name}" ${product.name === name ? 'selected' : ''}>${name}</option>`).join('')}
           </select>`
        : `<input list="product-list" type="text" name="products[${index}][name]" value="${product.name}" class="mt-1 w-full px-3 py-2 text-sm bg-white text-slate-900 border border-slate-300 rounded-md shadow-sm h-10" required />`;
    
    let stockInfoText = '';
    let stockInfoClass = 'text-slate-500'; // Default color

    if (product && product.name && productSales) {
        const productKey = getProductKey(product);
        const soldQty = productSales[productKey] || 0;
        const managedStock = state.stock[productKey] ?? 0;
        const remainingQty = managedStock - soldQty;
        stockInfoText = `(คงเหลือ: ${remainingQty})`;

        if (remainingQty < 0) {
            stockInfoClass = 'text-red-600';
        } else if (remainingQty === 0) {
            stockInfoClass = 'text-yellow-600';
        } else {
            stockInfoClass = 'text-green-600';
        }
    }

    const detailsDatalistId = `details-list-${index}`;
    const availableDetails = (product.name && productDetailsMap[product.name]) ? productDetailsMap[product.name] : [];

    let detailsInput;
    if (isLiveMode) {
        detailsInput = `<select name="products[${index}][details]" class="mt-1 w-full px-3 py-2 text-sm bg-white text-slate-900 border border-slate-300 rounded-md shadow-sm h-10">
         <option value="">-- ไม่มีรายละเอียด --</option>
         ${availableDetails.map(d => `<option value="${d}" ${product.details === d ? 'selected' : ''}>${d}</option>`).join('')}
       </select>`;
    } else {
        detailsInput = `<input list="${detailsDatalistId}" type="text" name="products[${index}][details]" value="${product.details}" class="mt-1 w-full px-3 py-2 text-sm bg-white ${product.details && product.details.includes('(PreOrder)') ? 'text-red-600 font-semibold' : 'text-slate-900'} border border-slate-300 rounded-md shadow-sm h-10">
       <datalist id="${detailsDatalistId}">
         ${availableDetails.map(d => `<option value="${d}"></option>`).join('')}
       </datalist>`;
    }

    const detailsClasses = "col-span-12 sm:col-span-5";
    const qtyClasses = "col-span-6 sm:col-span-3";
    const priceClasses = "col-span-6 sm:col-span-4";
    const deleteButtonHtml = isLiveMode ? '' : `
      <div class="col-span-3 sm:col-span-1 text-right">
        <button type="button" data-action="remove-modal-product" class="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-100">${ICONS.delete}</button>
      </div>
    `;
    const gridCols = isLiveMode ? 'grid-cols-12' : 'grid-cols-12';

    return `
    <div class="grid ${gridCols} gap-3 items-end p-4 bg-slate-50 rounded-lg border border-slate-200 product-item">
      <input type="hidden" name="products[${index}][id]" value="${product.id}">
      <input type="hidden" name="products[${index}][isSelect]" value="${isSelect}">
      <div class="col-span-12">
        <div class="flex justify-between items-center">
            <label class="block text-xs font-medium text-slate-600">Product Name<span class="stock-info font-semibold ml-2 ${stockInfoClass}">${stockInfoText}</span></label>
            ${isLiveMode ? `
                <button type="button" data-action="open-add-stock-modal" class="text-indigo-600 hover:text-indigo-800 p-1 rounded-full hover:bg-indigo-100 transition-colors" title="เพิ่มสินค้าใหม่">
                    ${ICONS.add}
                </button>
            ` : ''}
        </div>
        ${nameInput}
      </div>
      <div class="${detailsClasses}">
        <div class="flex justify-between items-center">
            <label class="block text-xs font-medium text-slate-600">Details</label>
            ${isLiveMode ? `
                <button type="button" data-action="open-add-stock-variant" class="text-indigo-600 hover:text-indigo-800 p-1 rounded-full hover:bg-indigo-100 transition-colors" title="เพิ่มรายละเอียดใหม่">
                    ${ICONS.add}
                </button>
            ` : ''}
        </div>
        ${detailsInput}
      </div>
      <div class="${qtyClasses}">
        <label class="block text-xs font-medium text-slate-600">Qty</label>
        <input type="number" inputmode="numeric" name="products[${index}][quantity]" value="${product.quantity}" class="mt-1 w-full px-3 py-2 text-sm bg-white text-slate-900 border border-slate-300 rounded-md text-right h-10">
      </div>
      <div class="${priceClasses}">
        <label class="block text-xs font-medium text-slate-600">Price</label>
        <input type="number" step="0.01" inputmode="decimal" name="products[${index}][unitPrice]" value="${product.unitPrice}" class="mt-1 w-full px-3 py-2 text-sm bg-white text-slate-900 border border-slate-300 rounded-md text-right h-10">
      </div>
      ${deleteButtonHtml}
    </div>`;
}

function renderEditProductModal() {
    const product = state.editingProduct;
    const imageSrc = state.productImages[product.name];
    const specHelpers = state.specHelpers || [];
    return `
    <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col">
        <div class="flex justify-between items-center p-6 border-b border-slate-200">
          <h2 class="text-2xl font-bold text-slate-800">แก้ไขสินค้า</h2>
          <button data-action="close-modal" class="text-slate-400 hover:text-slate-600">${ICONS.close}</button>
        </div>
        <form id="edit-product-form" class="overflow-y-auto">
          <div class="p-6 space-y-4">
            <div>
              <label class="block text-sm font-medium text-slate-700">ชื่อสินค้า</label>
              <input type="text" name="name" value="${product.name}" class="mt-1 block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-md" required />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700">รายละเอียด</label>
              <input type="text" name="details" value="${product.details}" class="mt-1 block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-md" />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700">ราคาต่อหน่วย</label>
              <div class="relative mt-1">
                <input type="number" name="unitPrice" step="0.01" inputmode="decimal" value="${product.unitPrice}" class="block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-md" required />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700">สเปคสินค้า (แสดงเฉพาะหน้า Live)</label>
              <textarea name="specifications" class="mt-1 block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-md" rows="3">${state.productSpecs[product.name] || ''}</textarea>
              <div class="mt-2 flex flex-wrap gap-2 items-center">
                ${specHelpers.map(helper => `
                  <div class="relative group">
                    <button type="button" data-action="add-spec-text" data-text="${helper.text}" class="px-2 py-1 text-xs font-medium text-indigo-700 bg-indigo-100 rounded-full hover:bg-indigo-200 transition-colors">
                      + ${helper.label}
                    </button>
                    ${helper.isCustom ? `
                      <button type="button" data-action="delete-custom-spec-helper" data-label="${helper.label}" class="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 hover:bg-red-700 transition-opacity" aria-label="Delete ${helper.label}">
                        &times;
                      </button>
                    ` : ''}
                  </div>
                `).join('')}
                <button type="button" data-action="add-custom-spec-helper" class="px-2 py-1 text-xs font-medium text-slate-600 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors">
                  + เพิ่มข้อความช่วยพิมพ์
                </button>
              </div>
            </div>
             <div>
                <label class="block text-sm font-medium text-slate-700">รูปภาพสินค้า</label>
                <input type="file" id="product-image-upload" name="image" accept="image/*" class="hidden">
                <input type="hidden" name="removeImage" id="remove-product-image-input" value="false">
                <div class="mt-1 flex items-center gap-4">
                    <div class="flex-shrink-0 h-24 w-24 rounded-md bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden">
                        <img id="product-image-preview" src="${imageSrc || ''}" class="h-full w-full object-contain ${!imageSrc ? 'hidden' : ''}" />
                        <div id="product-image-placeholder" class="text-center text-slate-400 ${imageSrc ? 'hidden' : ''}">
                            ${ICONS.upload.replace('class="h-5 w-5"', 'class="h-8 w-8 mx-auto"')}
                            <p class="text-xs mt-1">No Image</p>
                        </div>
                    </div>
                    <div class="flex flex-col gap-2">
                        <button type="button" data-action="trigger-image-upload" class="text-sm font-semibold py-2 px-3 bg-white text-slate-700 border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 transition-colors">อัปโหลดรูปภาพ</button>
                        <button type="button" data-action="remove-product-image" class="text-sm font-semibold py-2 px-3 bg-white text-red-600 border border-red-300 rounded-md shadow-sm hover:bg-red-50 transition-colors ${!imageSrc ? 'hidden' : ''}">ลบ</button>
                    </div>
                </div>
            </div>
          </div>
          <div class="flex justify-end gap-3 p-6 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
            <button type="button" data-action="close-modal" class="px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50">ยกเลิก</button>
            <button type="submit" class="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700">บันทึก</button>
          </div>
        </form>
      </div>
    </div>`;
}

function renderEditImageModal() {
    const product = state.editingProductImage;
    if (!product) return '';

    const imageSrc = state.productImages[product.name];

    return `
    <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md flex flex-col">
        <div class="flex justify-between items-center p-6 border-b border-slate-200">
          <h2 class="text-2xl font-bold text-slate-800">แก้ไขรูปภาพสินค้า</h2>
          <button data-action="close-modal" class="text-slate-400 hover:text-slate-600">${ICONS.close}</button>
        </div>
        <form id="edit-image-form" class="overflow-y-auto">
          <div class="p-6 space-y-4">
            <input type="hidden" name="name" value="${product.name}">
            <div>
              <label class="block text-sm font-medium text-slate-700">สินค้า</label>
              <p class="mt-1 text-lg font-semibold text-slate-800">${product.name}</p>
              <p class="text-xs text-slate-500">การเปลี่ยนรูปภาพนี้จะมีผลกับสินค้าชื่อ '${product.name}' ทุกรายการ</p>
            </div>
             <div>
                <label class="block text-sm font-medium text-slate-700">รูปภาพ</label>
                <input type="file" id="product-image-upload-modal" name="image" accept="image/*" class="hidden">
                <input type="hidden" name="removeImage" id="remove-product-image-input-modal" value="false">
                <div class="mt-1 flex items-center gap-4">
                    <div class="flex-shrink-0 h-24 w-24 rounded-md bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden">
                        <img id="product-image-preview-modal" src="${imageSrc || ''}" class="h-full w-full object-contain ${!imageSrc ? 'hidden' : ''}" />
                        <div id="product-image-placeholder-modal" class="text-center text-slate-400 ${imageSrc ? 'hidden' : ''}">
                            ${ICONS.upload.replace('class="h-5 w-5"', 'class="h-8 w-8 mx-auto"')}
                            <p class="text-xs mt-1">No Image</p>
                        </div>
                    </div>
                    <div class="flex flex-col gap-2">
                        <button type="button" data-action="trigger-image-upload-modal" class="text-sm font-semibold py-2 px-3 bg-white text-slate-700 border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 transition-colors">อัปโหลดรูปภาพ</button>
                        <button type="button" data-action="remove-product-image-modal" class="text-sm font-semibold py-2 px-3 bg-white text-red-600 border border-red-300 rounded-md shadow-sm hover:bg-red-50 transition-colors ${!imageSrc ? 'hidden' : ''}">ลบ</button>
                    </div>
                </div>
            </div>
          </div>
          <div class="flex justify-end gap-3 p-6 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
            <button type="button" data-action="close-modal" class="px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50">ยกเลิก</button>
            <button type="submit" class="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700">บันทึก</button>
          </div>
        </form>
      </div>
    </div>`;
}

function renderEditCustomerModal() {
    const customer = state.editingCustomer;
     return `
    <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col">
        <div class="flex justify-between items-center p-6 border-b border-slate-200">
          <h2 class="text-2xl font-bold text-slate-800">แก้ไขข้อมูลลูกค้า</h2>
          <button data-action="close-modal" class="text-slate-400 hover:text-slate-600">${ICONS.close}</button>
        </div>
        <form id="edit-customer-form">
          <div class="p-6 space-y-4">
            <div>
              <label class="block text-sm font-medium text-slate-700">ชื่อลูกค้า</label>
              <input type="text" name="name" value="${customer.name}" class="mt-1 block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-md" required />
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700">Parcel Size</label>
              <input type="text" name="parcelSize" value="${customer.parcelSize}" class="mt-1 block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-md" />
            </div>
          </div>
          <div class="flex justify-end gap-3 p-6 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
            <button type="button" data-action="close-modal" class="px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50">ยกเลิก</button>
            <button type="submit" class="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700">บันทึก</button>
          </div>
        </form>
      </div>
    </div>`;
}

function renderAddCustomerModal() {
    if (!state.isAddingCustomer) return '';
    return `
    <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md flex flex-col">
        <div class="flex justify-between items-center p-6 border-b border-slate-200">
          <h2 class="text-2xl font-bold text-slate-800">เพิ่มลูกค้าใหม่</h2>
          <button data-action="close-modal" class="text-slate-400 hover:text-slate-600">${ICONS.close}</button>
        </div>
        <form id="add-customer-form">
            <div class="p-6 space-y-4">
                <div>
                    <label class="block text-sm font-medium text-slate-700">ชื่อลูกค้า</label>
                    <input type="text" name="name" class="mt-1 block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-md" required />
                </div>
                <div>
                    <label class="block text-sm font-medium text-slate-700">Parcel Size</label>
                    <input type="text" name="parcelSize" class="mt-1 block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-md" />
                </div>
            </div>
            <div class="flex justify-end gap-3 p-6 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
                <button type="button" data-action="close-modal" class="px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50">ยกเลิก</button>
                <button type="submit" class="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700">บันทึก</button>
            </div>
        </form>
      </div>
    </div>`;
}

function renderAdjustStockModal() {
    const product = state.editingStockProduct;
    if (!product) return '';
    const stock = state.stock[product.key] ?? 0;
    return `
    <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md flex flex-col">
        <div class="flex justify-between items-center p-6 border-b border-slate-200">
          <h2 class="text-2xl font-bold text-slate-800">ปรับสต็อก</h2>
          <button data-action="close-modal" class="text-slate-400 hover:text-slate-600">${ICONS.close}</button>
        </div>
        <form id="adjust-stock-form">
            <input type="hidden" name="productKey" value="${product.key}" />
            <div class="p-6 space-y-4">
                <div>
                    <h3 class="font-semibold text-slate-700">${product.name}</h3>
                    <p class="text-sm text-slate-500">${product.details || 'No details'}</p>
                </div>
                <div class="p-3 bg-indigo-50 text-indigo-800 text-sm rounded-md">
                   คุณกำลังปรับจำนวนสินค้า <strong class="font-semibold">ในสต็อกทั้งหมด</strong> ยอดคงเหลือจะถูกคำนวณโดยการหักยอดที่ขายไปแล้วออกจากจำนวนนี้
                </div>
                <div>
                    <label for="stock-input" class="block text-sm font-medium text-slate-700">จำนวนในสต็อก</label>
                    <input id="stock-input" type="number" inputmode="numeric" name="stock" value="${stock}" class="mt-1 block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-md" required />
                </div>
            </div>
            <div class="flex justify-end gap-3 p-6 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
                <button type="button" data-action="close-modal" class="px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50">ยกเลิก</button>
                <button type="submit" class="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700">บันทึก</button>
            </div>
        </form>
      </div>
    </div>`;
}

function renderEditPriceModal() {
    const product = state.editingPriceProduct;
    if (!product) return '';
    return `
    <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md flex flex-col">
        <div class="flex justify-between items-center p-6 border-b border-slate-200">
          <h2 class="text-2xl font-bold text-slate-800">แก้ไขราคา</h2>
          <button data-action="close-modal" class="text-slate-400 hover:text-slate-600">${ICONS.close}</button>
        </div>
        <form id="edit-price-form">
            <input type="hidden" name="productKey" value="${product.key}" />
            <div class="p-6 space-y-4">
                <div>
                    <h3 class="font-semibold text-slate-700">${product.name}</h3>
                    <p class="text-sm text-slate-500">${product.details || 'No details'}</p>
                </div>
                <div class="p-3 bg-indigo-50 text-indigo-800 text-sm rounded-md">
                   การแก้ไขราคานี้จะมีผลกับสินค้าชื่อ <strong>'${product.name}'</strong> ทั้งหมดในทุกออเดอร์และในสต็อก
                </div>
                <div>
                    <label for="price-input-modal" class="block text-sm font-medium text-slate-700">ราคาใหม่ต่อหน่วย</label>
                    <input id="price-input-modal" type="number" step="0.01" inputmode="decimal" name="unitPrice" value="${product.unitPrice.toFixed(2)}" class="mt-1 block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-md" required />
                </div>
            </div>
            <div class="flex justify-end gap-3 p-6 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
                <button type="button" data-action="close-modal" class="px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50">ยกเลิก</button>
                <button type="submit" class="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700">บันทึก</button>
            </div>
        </form>
      </div>
    </div>`;
}

function renderAddStockVariantModal() {
    const product = state.addingStockVariantFrom;
    if (!product) return '';
    
    return `
    <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md flex flex-col">
        <div class="flex justify-between items-center p-6 border-b border-slate-200">
          <h2 class="text-2xl font-bold text-slate-800">เพิ่มสต็อกตัวเลือกใหม่</h2>
          <button data-action="close-modal" class="text-slate-400 hover:text-slate-600">${ICONS.close}</button>
        </div>
        <form id="add-stock-variant-form">
            <input type="hidden" name="originalProductKey" value="${product.key}" />
            <div class="p-6 space-y-4">
                <div>
                    <h3 class="font-semibold text-slate-700">${product.name}</h3>
                    <p class="text-sm text-slate-500">ราคา: ${product.unitPrice.toFixed(2)}</p>
                </div>
                <div class="p-3 bg-indigo-50 text-indigo-800 text-sm rounded-md">
                   สร้างสต็อกสินค้าใหม่โดยใช้ข้อมูลเดิม แต่เปลี่ยนรายละเอียดสินค้า
                </div>
                <div>
                    <label for="new-details-input" class="block text-sm font-medium text-slate-700">รายละเอียดใหม่</label>
                    <input id="new-details-input" type="text" name="newDetails" value="" class="mt-1 block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-md" required placeholder="เช่น สี, ขนาด, รุ่น" />
                </div>
            </div>
            <div class="flex justify-end gap-3 p-6 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
                <button type="button" data-action="close-modal" class="px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50">ยกเลิก</button>
                <button type="submit" class="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700">บันทึก</button>
            </div>
        </form>
      </div>
    </div>`;
}

function renderAddStockModal() {
    return `
    <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col">
        <div class="flex justify-between items-center p-6 border-b border-slate-200">
          <h2 class="text-2xl font-bold text-slate-800">สร้างสต๊อคสินค้าใหม่</h2>
          <button data-action="close-modal" class="text-slate-400 hover:text-slate-600">${ICONS.close}</button>
        </div>
        <form id="add-stock-form">
            <div class="p-6 space-y-4">
                <div>
                    <label class="block text-sm font-medium text-slate-700">ชื่อสินค้า</label>
                    <input type="text" name="name" class="mt-1 block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-md" required />
                </div>
                <div>
                    <label class="block text-sm font-medium text-slate-700">รายละเอียด</label>
                    <input type="text" name="details" class="mt-1 block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-md" placeholder="เว้นว่างได้" />
                </div>
            </div>
            <div class="flex justify-end gap-3 p-6 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
                <button type="button" data-action="close-modal" class="px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50">ยกเลิก</button>
                <button type="submit" class="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700">บันทึก</button>
            </div>
        </form>
      </div>
    </div>`;
}

function renderAddSpecHelperModal() {
    if (!state.isAddingSpecHelper) return '';
    return `
    <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md flex flex-col">
        <div class="flex justify-between items-center p-6 border-b border-slate-200">
          <h2 class="text-2xl font-bold text-slate-800">เพิ่มข้อความช่วยพิมพ์</h2>
          <button data-action="close-modal" class="text-slate-400 hover:text-slate-600">${ICONS.close}</button>
        </div>
        <form id="add-spec-helper-form" class="overflow-y-auto">
          <div class="p-6 space-y-4">
            <div>
              <label for="spec-helper-label" class="block text-sm font-medium text-slate-700">ข้อความ (เช่น "รอบเอว")</label>
              <input id="spec-helper-label" type="text" name="label" class="mt-1 block w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-md" required />
              <p class="mt-1 text-xs text-slate-500">ข้อความนี้จะกลายเป็นชื่อปุ่ม และเมื่อกดจะเพิ่มข้อความตามด้วย ":"</p>
            </div>
          </div>
          <div class="flex justify-end gap-3 p-6 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
            <button type="button" data-action="close-modal" class="px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50">ยกเลิก</button>
            <button type="submit" class="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700">บันทึก</button>
          </div>
        </form>
      </div>
    </div>`;
}

function renderPrintPreviewModal() {
    if (!state.printPreviewContent) return '';
    const hasOrders = state.printPreviewContent.orders && state.printPreviewContent.orders.length > 0;
    const canShare = 'share' in navigator;

    let primaryButton;
    if (hasOrders) {
        // Check if there is enough stock for the order
        let canFulfill = true;
        const requiredStock = {};
        for (const order of state.printPreviewContent.orders) {
            for (const product of order.products) {
                const key = getProductKey(product);
                requiredStock[key] = (requiredStock[key] || 0) + product.quantity;
            }
        }
        for (const key in requiredStock) {
            if ((state.stock[key] ?? 0) < requiredStock[key]) {
                canFulfill = false;
                break;
            }
        }
        
        primaryButton = `<button type="button" data-action="print-and-deduct" class="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed" ${!canFulfill ? 'disabled title="Insufficient stock to fulfill this order."' : ''}>${ICONS.print} Print & Deduct Stock</button>`;
    } else {
        primaryButton = `<button type="button" data-action="confirm-print" class="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 flex items-center gap-2">${ICONS.print} Print</button>`;
    }

    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const timestampTitle = `ORDER_${month}${day}_${hours}${minutes}`;

    return `
    <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" aria-modal="true" role="dialog">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col">
        <div class="flex justify-between items-center p-6 border-b border-slate-200">
          <div class="flex items-center gap-4">
            <button data-action="close-print-preview" class="text-slate-500 hover:text-slate-700 p-1 rounded-full hover:bg-slate-100 transition-colors" aria-label="Back to main page">
                ${ICONS.undo.replace('class="h-5 w-5"', 'class="h-6 w-6"')}
            </button>
            <h2 class="text-2xl font-bold text-slate-800">Print Preview: ${timestampTitle}</h2>
          </div>
          <button data-action="close-print-preview" class="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors" aria-label="Close print preview">${ICONS.close}</button>
        </div>
        <div class="flex-grow overflow-y-auto p-4 bg-slate-200">
            <iframe id="print-preview-iframe" title="${state.printPreviewContent.title}" class="w-full h-full border-0 shadow-lg"></iframe>
        </div>
        <div class="flex justify-end gap-3 p-6 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
          <button type="button" data-action="close-print-preview" class="px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50">Close</button>
          ${canShare ? `
            <button type="button" data-action="share-print-preview" class="px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 flex items-center gap-2">
              ${ICONS.share.replace('h-4 w-4', 'h-5 w-5')} แชร์
            </button>
          ` : ''}
          ${hasOrders ? `<button type="button" data-action="confirm-print" class="px-4 py-2 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 flex items-center gap-2">Print Only</button>` : ''}
          ${primaryButton}
        </div>
      </div>
    </div>
    `;
}

function renderLiveImageModal() {
    const imageSrc = state.productImages[state.liveProduct.name];
    const specText = state.productSpecs[state.liveProduct.name] || '';

    const imageContent = imageSrc
        ? `<img src="${imageSrc}" alt="Product Image" class="max-w-full max-h-full object-contain">`
        : `<div class="text-slate-400 flex flex-col items-center justify-center h-full"><svg class="h-24 w-24" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg><p class="mt-4 text-lg">No Image Available</p></div>`;

    const specContent = specText
        ? `<div class="p-4 sm:p-8"><h3 class="text-2xl font-bold text-slate-100 mb-4">Specifications</h3><p class="text-3xl md:text-5xl text-slate-300 whitespace-pre-wrap leading-normal md:leading-snug">${specText}</p></div>`
        : `<div class="text-slate-400 flex items-center justify-center h-full p-4 sm:p-8"><p class="text-3xl md:text-5xl text-center leading-normal md:leading-snug">No Specifications</p></div>`;
    
    return `
    <div class="fixed inset-0 bg-black bg-opacity-90 z-50 flex flex-col p-4 sm:p-8" data-action="close-live-image-modal" role="dialog" aria-modal="true">
        <button type="button" data-action="close-live-image-modal" class="absolute top-4 right-4 text-white hover:text-slate-300 z-[51] p-2 rounded-full bg-black bg-opacity-50 transition-colors" aria-label="Close viewer">
            ${ICONS.close.replace('h-6 w-6', 'h-8 w-8')}
        </button>
        <div class="flex-grow flex flex-col md:flex-row gap-4 md:gap-8 items-center justify-center h-full w-full max-h-full">
            <div class="flex items-center justify-center w-full md:w-1/2 h-1/2 md:h-full">${imageContent}</div>
            <div class="w-full md:w-1/2 h-1/2 md:h-full overflow-y-auto">${specContent}</div>
        </div>
    </div>
    `;
}

function renderImageViewerModal() {
    if (!state.viewingImage) return '';

    return `
    <div class="fixed inset-0 bg-black bg-opacity-80 z-50 flex justify-center items-center p-4 transition-opacity duration-300" data-action="close-image-viewer" role="dialog" aria-modal="true" aria-labelledby="image-viewer-title">
      <div class="relative max-w-4xl max-h-[90vh] w-auto">
        <img src="${state.viewingImage.src}" alt="${state.viewingImage.alt}" class="block max-w-full max-h-[90vh] rounded-lg shadow-2xl">
        <div id="image-viewer-title" class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent text-white text-center rounded-b-lg">${state.viewingImage.alt}</div>
        <button data-action="close-image-viewer" class="absolute -top-2 -right-2 text-white bg-slate-800 rounded-full p-2 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-white" aria-label="Close image viewer">
          ${ICONS.close}
        </button>
      </div>
    </div>`;
}

function renderConfirmationModal() {
    if (!state.confirmationModal) return '';
    const { 
        message, 
        confirmText = 'ยืนยัน', 
        confirmClass = 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
        title = 'ยืนยันการดำเนินการ',
        icon = 'warning' // 'warning', 'question'
    } = state.confirmationModal;

    const icons = {
        warning: `<svg xmlns="http://www.w3.org/2000/svg" class="mx-auto h-16 w-16 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>`,
        question: `<svg xmlns="http://www.w3.org/2000/svg" class="mx-auto h-16 w-16 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>`
    };

    return `
    <div class="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4" aria-modal="true" role="dialog">
      <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md flex flex-col">
        <div class="p-8 text-center">
            ${icons[icon] || icons.warning}
            <h3 class="mt-5 text-xl font-bold text-slate-800">${title}</h3>
            <p class="mt-2 text-lg text-slate-600">${message}</p>
        </div>
        <div class="flex justify-center gap-4 p-6 border-t border-slate-200 bg-slate-50 rounded-b-2xl">
          <button type="button" data-action="cancel-action" class="w-full px-4 py-2.5 bg-white text-slate-700 font-semibold border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400">
            ยกเลิก
          </button>
          <button type="button" data-action="confirm-action" class="w-full px-4 py-2.5 text-white font-semibold rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 ${confirmClass}">
            ${confirmText}
          </button>
        </div>
      </div>
    </div>
    `;
}

// --- EVENT HANDLERS & INITIALIZATION ---

function setupEventListeners() {
    document.body.addEventListener('click', handleGlobalClick);
    document.body.addEventListener('change', handleGlobalChange);
    document.body.addEventListener('input', handleGlobalInput);
    document.body.addEventListener('submit', handleGlobalSubmit);
    document.body.addEventListener('focusout', handleGlobalFocusout);
}

function handleGlobalClick(e) {
    const target = e.target.closest('[data-action]');
    if (!target) return;

    const action = target.dataset.action;
    
    switch(action) {
        case 'upload-csv': document.getElementById('file-upload').click(); break;
        case 'download-csv': handleDownloadCsv(); break;
        case 'share-csv': handleShareCsv(); break;
        case 'upload-stock-csv': document.getElementById('stock-file-upload').click(); break;
        case 'upload-images': document.getElementById('image-json-upload').click(); break;
        case 'download-images': handleDownloadImages(); break;
        case 'share-stock-csv': handleShareStockCsv(); break;
        case 'change-tab': setState({ activeTab: target.dataset.tabId }); break;
        case 'toggle-csv-viewer': setState({ isCsvViewerOpen: !state.isCsvViewerOpen }); break;
        case 'toggle-stock-viewer': setState({ isStockViewerOpen: !state.isStockViewerOpen }); break;
        case 'toggle-live-details': setState({ isLiveDetailsVisible: !state.isLiveDetailsVisible }); break;
        case 'set-live-sub-tab': setState({ liveViewActiveSubTab: target.dataset.subTab }); break;
        case 'clear-csv': setState({ rawCsv: '', orders: [] }, { history: true, save: true }); break;
        case 'clear-stock': setState({ stock: {} }, { history: true, save: true }); break;
        case 'undo': handleUndo(); break;
        case 'redo': handleRedo(); break;
        case 'open-edit-order': handleOpenEditOrderModal(target.dataset.orderId); break;
        case 'open-edit-product': handleOpenEditProductModal(target.dataset.productId, target.dataset.productKey); break;
        case 'open-edit-image': handleOpenEditImageModal(target.dataset.productName); break;
        case 'open-edit-customer': handleOpenEditCustomerModal(target.dataset.customerName); break;
        case 'open-add-customer-modal': setState({ isAddingCustomer: true }); break;
        case 'open-adjust-stock': handleOpenAdjustStockModal(target.dataset.productKey); break;
        case 'open-add-stock-modal': setState({ isAddingStockItem: true }); break;
        case 'open-add-stock-variant': {
            let productKey = target.dataset.productKey;
            
            if (target.closest('#live-order-form')) {
                const form = document.getElementById('live-order-form');
                if (form) {
                    const liveProduct = {
                        name: form.querySelector('[name="products[0][name]"]')?.value || '',
                        details: form.querySelector('[name="products[0][details]"]')?.value || '',
                        unitPrice: form.querySelector('[name="products[0][unitPrice]"]')?.value || 0,
                    };

                    if (!liveProduct.name) {
                        alert('กรุณาเลือกสินค้าก่อนเพิ่มรายละเอียดใหม่');
                        return;
                    }
                    productKey = getProductKey(liveProduct);
                }
            }

            if (!productKey) {
                console.error("Could not determine product key for 'open-add-stock-variant'");
                return;
            }

            const product = getAllKnownProducts().find(p => p.key === productKey);
            if (product) {
                handleOpenAddStockVariantModal(productKey);
            } else {
                alert('ไม่พบสินค้านี้ในระบบ กรุณาเลือกสินค้าที่มีอยู่เพื่อเพิ่มตัวเลือก');
            }
            break;
        }
        case 'open-live-image-modal': setState({ isLiveImageModalOpen: true }); break;
        case 'close-live-image-modal': setState({ isLiveImageModalOpen: false }); break;
        case 'open-edit-price-modal': {
            const productKey = target.dataset.productKey;
            const product = getAllKnownProducts().find(p => p.key === productKey);
            if (product) {
                setState({ editingPriceProduct: product });
            }
            break;
        }
        case 'view-image': {
            const src = target.dataset.imageSrc;
            const name = target.dataset.productName;
            if (src) {
                setState({ viewingImage: { src, alt: name } });
            }
            break;
        }
        case 'close-image-viewer':
            setState({ viewingImage: null });
            break;
        case 'close-modal': closeAllModals(); break;
        case 'add-modal-product': handleAddModalProduct(target.dataset.isSelect === 'true', target.dataset.isPreorder === 'true'); break;
        case 'add-spec-text': {
            const textToAdd = target.dataset.text;
            const form = target.closest('form');
            if (form) {
                const textarea = form.querySelector('textarea[name="specifications"]');
                if (textarea) {
                    const currentValue = textarea.value;
                    const separator = currentValue.trim().length > 0 && !currentValue.endsWith('\n') ? '\n' : '';
                    textarea.value += separator + textToAdd;
                    textarea.focus();
                    textarea.selectionStart = textarea.selectionEnd = textarea.value.length;
                }
            }
            break;
        }
        case 'add-custom-spec-helper': {
            setState({ isAddingSpecHelper: true });
            break;
        }
        case 'delete-custom-spec-helper': {
            const labelToDelete = target.dataset.label;
            setState({
                confirmationModal: {
                    title: 'ยืนยันการลบ',
                    message: `คุณแน่ใจหรือไม่ว่าต้องการลบปุ่มช่วยพิมพ์ "${labelToDelete}"?`,
                    confirmText: 'ลบ',
                    confirmClass: 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
                    onConfirm: () => {
                        const updatedHelpers = state.specHelpers.filter(h => h.label !== labelToDelete);
                        setState({ 
                            specHelpers: updatedHelpers,
                            confirmationModal: null
                        }, { save: true });
                    }
                }
            });
            break;
        }
        case 'trigger-image-upload': document.getElementById('product-image-upload').click(); break;
        case 'remove-product-image': handleRemoveProductImage(); break;
        case 'trigger-image-upload-modal': document.getElementById('product-image-upload-modal').click(); break;
        case 'remove-product-image-modal': handleRemoveProductImageModal(); break;
        case 'remove-modal-product': target.closest('.product-item').remove(); break;
        case 'delete-order': handleDeleteOrder(target.dataset.orderId); break;
        case 'delete-customer': handleDeleteCustomer(target.dataset.customerName); break;
        case 'delete-stock-item': handleDeleteStockItem(target.dataset.productKey); break;
        case 'print-order': handlePrintOrder(target.dataset.orderId); break;
        case 'print-selected-orders': handlePrintSelectedOrders(); break;
        case 'print-product-summary': handlePrintProductSummary(target.dataset.productName); break;
        case 'print-all-selected-slips': handlePrintAllSelectedSlips(); break;
        case 'download-selected-csv': handleDownloadSelectedCsv(); break;
        case 'share-print-preview': handleSharePrintPreview(); break;
        case 'close-print-preview': setState({ printPreviewContent: null }); break;
        case 'confirm-print': handleConfirmPrint(); break;
        case 'print-and-deduct': handlePrintAndDeduct(); break;
        case 'confirm-action':
            if (state.confirmationModal && typeof state.confirmationModal.onConfirm === 'function') {
                state.confirmationModal.onConfirm();
            }
            break;
        case 'cancel-action':
            setState({ confirmationModal: null });
            break;
        case 'save-order': {
            const form = document.getElementById('edit-order-form');
            if (form && form.checkValidity()) {
                handleSaveOrder(form);
            } else if (form) {
                form.reportValidity();
            }
            break;
        }
        case 'live-order-from-list': {
            const customerName = target.dataset.customerName;
            const form = document.getElementById('live-order-form');
            if (!form) break;
            
            const productName = form.querySelector('[name="products[0][name]"]').value;
            if (!productName) {
                alert('กรุณาเลือกสินค้าก่อนทำการสั่งซื้อ');
                break;
            }
            
            const product = {
                name: productName,
                details: form.querySelector('[name="products[0][details]"]').value,
                quantity: parseInt(form.querySelector('[name="products[0][quantity]"]').value, 10) || 1,
                unitPrice: parseFloat(form.querySelector('[name="products[0][unitPrice]"]').value) || 0,
            };

            const existingCustomer = getUniqueCustomers().find(c => c.name === customerName);
            const parcelSize = existingCustomer ? existingCustomer.parcelSize : '';
            
            setState({
                confirmationModal: {
                    title: 'ยืนยันการสั่งซื้อ',
                    message: `'${product.name}${product.details ? ` (${product.details})` : ''}' ให้กับคุณ '${customerName}' หรือไม่?`,
                    confirmText: 'ยืนยัน',
                    confirmClass: 'bg-green-600 hover:bg-green-700 focus:ring-green-500',
                    icon: 'question',
                    onConfirm: () => handleLiveOrder({ customerName, parcelSize, product })
                }
            });
            break;
        }
        case 'live-cancel-from-list': {
            const customerName = target.dataset.customerName;
            const form = document.getElementById('live-order-form');
            if (!form) break;

            const productName = form.querySelector('[name="products[0][name]"]').value;
             if (!productName) {
                alert('กรุณาเลือกสินค้าที่จะยกเลิก');
                break;
            }

            const product = {
                name: productName,
                details: form.querySelector('[name="products[0][details]"]').value,
                quantity: parseInt(form.querySelector('[name="products[0][quantity]"]').value, 10) || 1,
                unitPrice: parseFloat(form.querySelector('[name="products[0][unitPrice]"]').value) || 0,
            };

            setState({
                confirmationModal: {
                    title: 'ยืนยันการยกเลิก',
                    message: `'${product.name}${product.details ? ` (${product.details})` : ''}' จากคุณ '${customerName}' หรือไม่?`,
                    confirmText: 'ยืนยันยกเลิก',
                    confirmClass: 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
                    icon: 'warning',
                    onConfirm: () => handleLiveCancelOrder({ customerName, product })
                }
            });
            break;
        }
        case 'live-order': {
            const form = document.getElementById('live-order-form');
            if (!form) break;

            const formData = new FormData(form);
            const customerName = formData.get('customerName')?.trim();
            const productName = formData.get('products[0][name]');

            if (!customerName || !productName) {
                alert('กรุณาเลือกสินค้าและกรอกชื่อลูกค้า');
                break;
            }
            
            const product = {
                name: productName,
                details: formData.get('products[0][details]'),
                quantity: parseInt(formData.get('products[0][quantity]'), 10) || 1,
                unitPrice: parseFloat(formData.get('products[0][unitPrice]')) || 0,
            };
            const parcelSize = formData.get('parcelSize');

            handleLiveOrder({ customerName, parcelSize, product });
            break;
        }
    }
}

function handleGlobalChange(e) {
    const target = e.target;
    if (target.id === 'file-upload') handleFileChange(e);
    else if (target.id === 'stock-file-upload') handleStockFileChange(e);
    else if (target.id === 'image-json-upload') handleImageFileChange(e);
    else if (target.id === 'product-image-upload') handleProductImagePreview(target);
    else if (target.id === 'product-image-upload-modal') handleProductImagePreviewModal(target);
    else if (target.id === 'select-all-orders') handleToggleSelectAllOrders(target.checked);
    else if (target.id === 'select-all-product-items') handleToggleSelectAllProductItems(target.checked);
    else if (target.matches('[data-action="toggle-order-selection"]')) handleToggleOrderSelection(target.dataset.orderId);
    else if (target.matches('[data-action="toggle-product-summary-item"]')) handleToggleProductSummaryItem(target.dataset.key);
    else if (target.closest('#edit-order-form, #live-order-form') && (target.name.endsWith('[name]') || target.name.endsWith('[details]'))) {
        handleModalProductNameChange(target);
    }
}

function handleGlobalInput(e) {
    if (e.target.id === 'csv-textarea') {
        const csvText = e.target.value;
        const newOrders = parseCsv(csvText);
        setState({ rawCsv: csvText, orders: newOrders }, { render: false, save: false });
    } else if (e.target.closest('#live-order-form [name^="products[0]"]')) {
        const form = e.target.closest('form');
        const updatedLiveProduct = {
            name: form.querySelector('[name="products[0][name]"]')?.value,
            details: form.querySelector('[name="products[0][details]"]')?.value,
            quantity: form.querySelector('[name="products[0][quantity]"]')?.value,
            unitPrice: form.querySelector('[name="products[0][unitPrice]"]')?.value,
        };
        // Update state without re-rendering to avoid losing focus/cursor position
        setState({ liveProduct: updatedLiveProduct }, { render: false });
        // Update the customer lists live as the product details change
        if (e.target.name.endsWith('[name]') || e.target.name.endsWith('[details]')) {
             updateLiveCustomerLists();
        }
        updateLiveProductDetailsDisplay();
    } else if (e.target.matches('#edit-order-form input[name="customerName"], #live-order-form input[name="customerName"]')) {
        handleModalCustomerNameChange(e.target);
    }
}

async function handleGlobalSubmit(e) {
    e.preventDefault();
    if (e.target.id === 'edit-product-form') await handleSaveProduct(e.target);
    else if (e.target.id === 'edit-image-form') await handleSaveProductImage(e.target);
    else if (e.target.id === 'edit-customer-form') handleSaveCustomer(e.target);
    else if (e.target.id === 'add-customer-form') handleSaveNewCustomer(e.target);
    else if (e.target.id === 'adjust-stock-form') handleSaveStock(e.target);
    else if (e.target.id === 'add-stock-form') handleSaveNewStock(e.target);
    else if (e.target.id === 'add-stock-variant-form') handleSaveStockVariant(e.target);
    else if (e.target.id === 'add-spec-helper-form') handleSaveSpecHelper(e.target);
    else if (e.target.id === 'edit-price-form') handleSavePriceFromModal(e.target);
}

function handleGlobalFocusout(e) {
    if (e.target.id === 'csv-textarea') {
        setState({}, { save: true, render: true, history: true });
    } else if (e.target.id === 'stock-csv-textarea') {
        const csvText = e.target.value;
        try {
            const newStock = csvText.trim() ? parseStockCsv(csvText) : {};
            setState({ stock: newStock }, { save: true, render: true, history: true });
        } catch (err) {
            alert(`Invalid CSV format for stock data: ${err.message}\nReverting to previous state.`);
            renderApp();
        }
    }
}

function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result;
        setState({ rawCsv: text, orders: parseCsv(text) }, { history: true, save: true });
      };
      reader.readAsText(file);
    }
}

function handleStockFileChange(event) {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
            const text = e.target?.result;
            const newStock = parseStockCsv(text);
            setState({ stock: newStock }, { history: true, save: true });
        } catch (err) {
            alert(`Error reading CSV file: ${err.message}`);
        }
      };
      reader.onerror = () => {
        alert('Failed to read the file.');
      }
      reader.readAsText(file);
    }
    // Clear the input value to allow re-uploading the same file
    event.target.value = '';
}

function handleImageFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const text = e.target?.result;
            const parsedData = JSON.parse(text);

            // Basic validation
            if (typeof parsedData !== 'object' || parsedData === null || Array.isArray(parsedData)) {
                throw new Error("Invalid format: Not a JSON object.");
            }

            let imageCount = 0;
            for (const key in parsedData) {
                const value = parsedData[key];
                if (typeof value !== 'string' || !value.startsWith('data:image/')) {
                     console.warn(`Skipping invalid entry for "${key}": Value is not a valid base64 image data URI.`);
                     delete parsedData[key]; // Remove invalid entry
                } else {
                    imageCount++;
                }
            }
            
            setState({ productImages: parsedData }, { history: false, save: false }); // Do not save to local storage, just update state
            alert(`นำเข้ารูปภาพสำเร็จ ${imageCount} รูป`);

        } catch (err) {
            console.error("Error processing image JSON file:", err);
            alert(`เกิดข้อผิดพลาดในการนำเข้าไฟล์: ${err.message}`);
        }
    };
    reader.onerror = () => {
        alert('ไม่สามารถอ่านไฟล์ได้');
    }
    reader.readAsText(file);
    
    // Clear the input value to allow re-uploading the same file
    event.target.value = '';
}

async function handleShareCsv() {
    if (!('share' in navigator)) {
        alert('Web Share API is not supported in your browser.');
        return;
    }

    const csvContent = state.rawCsv;
    const blob = new Blob([csvContent], { type: 'text/csv' });

    const now = new Date();
    const year = String(now.getFullYear()).slice(-2);
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const filename = `Order_${year}${month}${day}_${hours}${minutes}.csv`;

    const file = new File([blob], filename, { type: 'text/csv' });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
            await navigator.share({
                files: [file],
            });
        } catch (error) {
            if (error.name !== 'AbortError') {
                console.error('Error sharing CSV data:', error);
                alert(`Could not share the file. Error: ${error.message}`);
            }
        }
    } else {
        alert('Your browser does not support sharing this file type.');
    }
}

async function handleShareStockCsv() {
    if (!('share' in navigator)) {
        alert('Web Share API is not supported in your browser.');
        return;
    }

    const stockContent = generateStockCsv(state.stock);
    const blob = new Blob([stockContent], { type: 'text/csv' });

    const now = new Date();
    const year = String(now.getFullYear()).slice(-2);
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const filename = `Stock_${year}${month}${day}_${hours}${minutes}.csv`;

    const file = new File([blob], filename, { type: 'text/csv' });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
            await navigator.share({
                files: [file],
            });
        } catch (error) {
            // This error will be thrown if the user cancels the share.
            // We can safely ignore it.
            if (error.name !== 'AbortError') {
                console.error('Error sharing stock data:', error);
                alert(`Could not share the file. Error: ${error.message}`);
            }
        }
    } else {
        alert('Your browser does not support sharing this file type.');
    }
}

async function handleSharePrintPreview() {
    if (!('share' in navigator)) {
        alert('Web Share API is not supported in your browser.');
        return;
    }

    const content = state.printPreviewContent?.html;
    if (!content) {
        alert('No content to share.');
        return;
    }

    const blob = new Blob([content], { type: 'text/html' });

    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const filename = `ORDER_${month}${day}_${hours}${minutes}.html`;

    const file = new File([blob], filename, { type: 'text/html' });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
            await navigator.share({
                files: [file],
            });
        } catch (error) {
            if (error.name !== 'AbortError') {
                console.error('Error sharing content:', error);
                alert(`Could not share the file. Error: ${error.message}`);
            }
        }
    } else {
        alert('Your browser does not support sharing this file type.');
    }
}

function handleDownloadCsv() {
    const csvContent = generateCsv(state.orders);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);

    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const filename = `Order_${month}${day}.csv`;

    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function handleDownloadImages() {
    if (Object.keys(state.productImages).length === 0) {
        alert('ไม่มีรูปภาพให้ส่งออก');
        return;
    }

    const jsonContent = JSON.stringify(state.productImages, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);

    const now = new Date();
    const year = String(now.getFullYear()).slice(-2);
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const filename = `product_images_${year}${month}${day}.json`;

    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// --- MODAL & FORM LOGIC ---
function closeAllModals() {
    setState({ 
        editingOrder: null, 
        editingCustomer: null, 
        editingProduct: null,
        editingStockProduct: null,
        addingStockVariantFrom: null,
        isAddingStockItem: false,
        isAddingCustomer: false,
        isLiveImageModalOpen: false,
        editingProductImage: null,
        confirmationModal: null,
        viewingImage: null,
        isAddingSpecHelper: false,
        editingPriceProduct: null,
    });
}

function handleSavePriceFromModal(form) {
    const formData = new FormData(form);
    const productKey = formData.get('productKey');
    const newPrice = parseFloat(formData.get('unitPrice'));

    if (!productKey || isNaN(newPrice)) {
        alert("Invalid price value.");
        return;
    }

    const [name] = productKey.split('|');

    // 1. Update all orders with the matching product name
    const updatedOrders = JSON.parse(JSON.stringify(state.orders));
    updatedOrders.forEach(order => {
        order.products.forEach(product => {
            if (product.name === name) {
                product.unitPrice = newPrice;
            }
        });
    });

    // 2. Update stock by re-keying all items with the matching product name
    const newStock = {};
    Object.keys(state.stock).forEach(key => {
        const [currentName, currentDetails] = key.split('|');
        if (currentName === name) {
            // This product's price needs to be updated.
            const newKey = `${currentName}|${currentDetails}|${newPrice.toFixed(2)}`;
            // Handle potential merging if different-priced items now have same key
            newStock[newKey] = (newStock[newKey] || 0) + state.stock[key];
        } else {
            // This product is not affected, copy it as is.
            newStock[key] = state.stock[key];
        }
    });

    // 3. Update CSV and final state
    const newRawCsv = generateCsv(updatedOrders);
    setState({
        orders: updatedOrders,
        stock: newStock,
        rawCsv: newRawCsv,
        editingPriceProduct: null // Close modal
    }, { history: true, save: true });
}

function handleSaveSpecHelper(form) {
    const formData = new FormData(form);
    const label = formData.get('label')?.trim();

    if (!label) {
        alert('กรุณากรอกข้อความ');
        return;
    }

    if (state.specHelpers.some(h => h.label === label)) {
        alert('มีปุ่มชื่อนี้อยู่แล้ว');
        return;
    }
    
    const text = `${label}: `;
    const newHelper = { label, text, isCustom: true };
    const updatedHelpers = [...state.specHelpers, newHelper];
    
    setState({
        specHelpers: updatedHelpers,
        isAddingSpecHelper: false,
    }, { save: true });
}

function handleProductImagePreview(fileInput) {
    const file = fileInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const preview = document.getElementById('product-image-preview');
            const placeholder = document.getElementById('product-image-placeholder');
            const removeBtn = document.querySelector('[data-action="remove-product-image"]');
            const removeInput = document.getElementById('remove-product-image-input');

            if (preview && placeholder && removeBtn && removeInput) {
                preview.src = e.target.result;
                preview.classList.remove('hidden');
                placeholder.classList.add('hidden');
                removeBtn.classList.remove('hidden');
                removeInput.value = 'false';
            }
        };
        reader.readAsDataURL(file);
    }
}

function handleRemoveProductImage() {
    const preview = document.getElementById('product-image-preview');
    const placeholder = document.getElementById('product-image-placeholder');
    const fileInput = document.getElementById('product-image-upload');
    const removeBtn = document.querySelector('[data-action="remove-product-image"]');
    const removeInput = document.getElementById('remove-product-image-input');

    if (preview && placeholder && fileInput && removeBtn && removeInput) {
        preview.src = '';
        preview.classList.add('hidden');
        placeholder.classList.remove('hidden');
        fileInput.value = ''; // Clear selected file
        removeBtn.classList.add('hidden');
        removeInput.value = 'true';
    }
}

function handleProductImagePreviewModal(fileInput) {
    const file = fileInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const preview = document.getElementById('product-image-preview-modal');
            const placeholder = document.getElementById('product-image-placeholder-modal');
            const removeBtn = document.querySelector('[data-action="remove-product-image-modal"]');
            const removeInput = document.getElementById('remove-product-image-input-modal');

            if (preview && placeholder && removeBtn && removeInput) {
                preview.src = e.target.result;
                preview.classList.remove('hidden');
                placeholder.classList.add('hidden');
                removeBtn.classList.remove('hidden');
                removeInput.value = 'false';
            }
        };
        reader.readAsDataURL(file);
    }
}

function handleRemoveProductImageModal() {
    const preview = document.getElementById('product-image-preview-modal');
    const placeholder = document.getElementById('product-image-placeholder-modal');
    const fileInput = document.getElementById('product-image-upload-modal');
    const removeBtn = document.querySelector('[data-action="remove-product-image-modal"]');
    const removeInput = document.getElementById('remove-product-image-input-modal');

    if (preview && placeholder && fileInput && removeBtn && removeInput) {
        preview.src = '';
        preview.classList.add('hidden');
        placeholder.classList.remove('hidden');
        fileInput.value = ''; // Clear selected file
        removeBtn.classList.add('hidden');
        removeInput.value = 'true';
    }
}

function handleDeleteOrder(orderId) {
    if (!orderId) return;
    const orderToDelete = state.orders.find(o => o.id === orderId);
    if (!orderToDelete) {
        console.error("Order to delete not found:", orderId);
        return;
    }

    setState({
        confirmationModal: {
            message: `คุณแน่ใจหรือไม่ว่าต้องการลบออเดอร์ของ '${orderToDelete.customerName}' ทั้งหมด?`,
            confirmText: 'ยืนยันการลบ',
            confirmClass: 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
            onConfirm: () => {
                const updatedOrders = state.orders.filter(o => o.id !== orderId);
                setState({
                    orders: updatedOrders,
                    rawCsv: generateCsv(updatedOrders),
                    editingOrder: null,
                    confirmationModal: null,
                }, { history: true, save: true });
            }
        }
    });
}

function handleDeleteCustomer(customerName) {
    if (!customerName) return;

    setState({
        confirmationModal: {
            message: `คุณแน่ใจหรือไม่ว่าต้องการลบลูกค้า '${customerName}' และออเดอร์ทั้งหมดของลูกค้าคนนี้?`,
            confirmText: 'ยืนยันการลบ',
            confirmClass: 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
            onConfirm: () => {
                const updatedOrders = state.orders.filter(o => o.customerName !== customerName);
                if (updatedOrders.length < state.orders.length) {
                    setState({
                        orders: updatedOrders,
                        rawCsv: generateCsv(updatedOrders),
                        confirmationModal: null,
                    }, { history: true, save: true });
                } else {
                     setState({ confirmationModal: null });
                }
            }
        }
    });
}

function handleDeleteStockItem(productKey) {
    if (!productKey) return;

    const product = getAllKnownProducts().find(p => p.key === productKey);
    if (!product) {
        console.error("Product to delete not found:", productKey);
        return;
    }

    const message = `คุณแน่ใจหรือไม่ว่าต้องการลบ '${product.name}${product.details ? ` (${product.details})` : ''}' ออกจากสต็อก? การดำเนินการนี้จะลบข้อมูลสต็อก, สเปค, และรูปภาพของสินค้านี้ แต่จะไม่มีผลกับออเดอร์ที่มีอยู่แล้ว`;

    setState({
        confirmationModal: {
            message: message,
            confirmText: 'ยืนยันการลบ',
            confirmClass: 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
            onConfirm: () => {
                // Set the item to a "deleting" state to trigger the animation
                setState({
                    confirmationModal: null,
                    deletingStockItemKey: productKey
                });
                
                // After the animation duration, remove the item from state and re-render
                setTimeout(() => {
                    const updatedStock = { ...state.stock };
                    delete updatedStock[productKey];

                    const updatedProductSpecs = { ...state.productSpecs };
                    const updatedProductImages = { ...state.productImages };
                    
                    // Check if any other product with the same name remains in orders or the *updated* stock
                    const nameStillExistsInOrders = state.orders.some(order => order.products.some(p => p.name === product.name));
                    const nameStillExistsInStock = Object.keys(updatedStock).some(key => key.startsWith(`${product.name}|`));

                    // If no other product with this name exists, delete the spec and image
                    if (!nameStillExistsInOrders && !nameStillExistsInStock) {
                        delete updatedProductSpecs[product.name];
                        delete updatedProductImages[product.name];
                    }

                    setState({
                        stock: updatedStock,
                        productSpecs: updatedProductSpecs,
                        productImages: updatedProductImages,
                        deletingStockItemKey: null, // Reset the deleting state
                    }, { history: true, save: true });
                }, 500); // 500ms matches the animation duration in CSS
            }
        }
    });
}

function handleOpenEditOrderModal(orderId) {
    if (orderId === 'new') {
        setState({ 
            editingOrder: { customerName: '', parcelSize: '', products: [{id: `product-${Date.now()}`, name: '', details: '', quantity: '1', unitPrice: '0'}] },
        });
    } else {
        const order = state.orders.find(o => o.id === orderId);
        if (order) {
            // Deep copy to avoid modifying state directly
            setState({ 
                editingOrder: JSON.parse(JSON.stringify(order)),
            });
        }
    }
}

function handleOpenEditProductModal(productId, productKey) {
    let product;
    if (productId) {
        // Find product by its unique ID within an order
        product = state.orders.flatMap(o => o.products).find(p => p.id === productId);
    } else if (productKey) {
        // Find product by its composite key (name|details|price), used for stock items
        product = getAllKnownProducts().find(p => p.key === productKey);
    }
    
    if (product) {
        // Set the found product for editing, re-using the existing modal
        setState({ editingProduct: {...product} });
    }
}

function handleOpenEditImageModal(productName) {
    if (productName) {
        setState({ editingProductImage: { name: productName } });
    }
}

function handleOpenAdjustStockModal(productKey) {
    const product = getAllKnownProducts().find(p => p.key === productKey);
    if (product) {
        setState({ editingStockProduct: product });
    }
}

function handleOpenAddStockVariantModal(productKey) {
    const product = getAllKnownProducts().find(p => p.key === productKey);
    if (product) {
        setState({ addingStockVariantFrom: product });
    }
}

function handleOpenEditCustomerModal(customerName) {
    const customer = getUniqueCustomers().find(c => c.name === customerName);
    if (customer) {
        setState({ editingCustomer: {...customer} });
    }
}

function handleAddModalProduct(isSelect, isPreOrder = false) {
    const container = document.getElementById('modal-products-container');
    if (!container) return;
    const index = container.children.length;
    const allProducts = getAllKnownProducts();
    const uniqueProductNames = Array.from(new Set(allProducts.map(p => p.name))).sort((a, b) => a.localeCompare(b, 'th'));
    const productSales = calculateProductSales();
    const newProductHtml = renderModalProductItem(
        { id: `product-${Date.now()}`, name: '', details: isPreOrder ? '(PreOrder)' : '', quantity: '1', unitPrice: '0' },
        index,
        uniqueProductNames,
        isSelect,
        productSales
    );
    container.insertAdjacentHTML('beforeend', newProductHtml);
}

function handleModalCustomerNameChange(inputElement) {
    const customerName = inputElement.value;
    const form = inputElement.closest('form');
    if (!form) return;

    const parcelSizeInput = form.querySelector('input[name="parcelSize"]');
    if (!parcelSizeInput) return;
    
    // Find the customer in the current orders list
    const existingOrder = state.orders.find(o => o.customerName === customerName);
    
    if (existingOrder) {
        parcelSizeInput.value = existingOrder.parcelSize || '';
    }
}

function updateLiveProductDetailsDisplay() {
    const imageContainer = document.getElementById('live-product-image-container');
    const specContainer = document.getElementById('live-product-spec-container');
    const specContent = document.getElementById('live-product-spec-display');
    if (!imageContainer || !specContainer || !specContent) return;

    const product = state.liveProduct;
    const imageSrc = state.productImages[product.name];
    const specText = state.productSpecs[product.name] || '';

    // Update image content
    if (imageSrc) {
        imageContainer.innerHTML = `<img src="${imageSrc}" class="w-full h-full object-contain" alt="Product Image" />`;
    } else {
        imageContainer.innerHTML = `
            <div class="text-center text-slate-400 p-4">
                <svg class="mx-auto h-16 w-16" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                <p class="text-sm mt-2">No Image</p>
            </div>
        `;
    }

    // Update spec content
    specContent.textContent = specText;

    // Adjust layout
    if (specText) {
        specContainer.style.display = 'block';
        imageContainer.classList.remove('w-full');
        imageContainer.classList.add('w-1/2');
    } else {
        specContainer.style.display = 'none';
        imageContainer.classList.remove('w-1/2');
        imageContainer.classList.add('w-full');
    }
}

function updateLiveCustomerLists() {
    const productForLive = state.liveProduct;
    const notOrderedList = document.getElementById('customers-not-ordered');
    const orderedList = document.getElementById('customers-ordered');
    
    if (!notOrderedList || !orderedList) return;

    if (!productForLive || !productForLive.name) {
        notOrderedList.innerHTML = '<li class="text-slate-400 italic">กรุณาเลือกสินค้า...</li>';
        orderedList.innerHTML = '<li class="text-slate-400 italic">ยังไม่มีลูกค้าสั่งสินค้านี้</li>';
        return;
    }

    const liveProductKey = getProductKey({
        name: (productForLive.name || '').trim(),
        details: (productForLive.details || '').trim(),
        unitPrice: productForLive.unitPrice || 0
    });

    const orderedCustomerNames = new Map();
    state.orders.forEach(order => {
        order.products.forEach(product => {
            if (getProductKey(product) === liveProductKey) {
                const currentQty = orderedCustomerNames.get(order.customerName) || 0;
                orderedCustomerNames.set(order.customerName, currentQty + product.quantity);
            }
        });
    });

    const allCustomers = getUniqueCustomers();
    const notOrderedCustomers = allCustomers.filter(c => !orderedCustomerNames.has(c.name));
    
    if (notOrderedCustomers.length > 0) {
        notOrderedList.innerHTML = notOrderedCustomers.sort((a,b) => a.name.localeCompare(b.name, 'th'))
            .map(customer => `
                <li class="flex justify-between items-center group p-1 hover:bg-slate-200 rounded">
                    <span class="cursor-default">${customer.name}</span>
                    <button type="button" title="สั่งซื้อ" data-action="live-order-from-list" data-customer-name="${customer.name}" class="p-1 text-slate-400 hover:text-green-600 hover:bg-green-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        ${ICONS.cart.replace('h-5 w-5', 'h-4 w-4')}
                    </button>
                </li>
            `).join('');
    } else {
        notOrderedList.innerHTML = '<li class="text-slate-400 italic">ลูกค้าทั้งหมดสั่งแล้ว</li>';
    }

    if (orderedCustomerNames.size > 0) {
        orderedList.innerHTML = [...orderedCustomerNames.entries()]
            .sort((a,b) => a[0].localeCompare(b[0], 'th'))
            .map(([name, qty]) => `
                <li class="flex justify-between items-center group p-1 hover:bg-slate-200 rounded">
                    <span class="cursor-default">${name} <span class="text-xs text-slate-500">(${qty})</span></span>
                    <button type="button" title="ยกเลิก" data-action="live-cancel-from-list" data-customer-name="${name}" class="p-1 text-slate-400 hover:text-red-600 hover:bg-red-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        ${ICONS.delete.replace('h-5 w-5', 'h-4 w-4')}
                    </button>
                </li>
            `).join('');
    } else {
         orderedList.innerHTML = '<li class="text-slate-400 italic">ยังไม่มีลูกค้าสั่งสินค้านี้</li>';
    }
}

function handleModalProductNameChange(inputElement) {
    const productItemDiv = inputElement.closest('.product-item');
    if (!productItemDiv) return;

    const nameInput = productItemDiv.querySelector('[name*="[name]"]');
    if (!nameInput) return;
    const newName = nameInput.value;

    const stockInfoSpan = productItemDiv.querySelector('.stock-info');
    const matchedProducts = getAllKnownProducts().filter(p => p.name === newName);
    
    const detailsInputContainer = productItemDiv.querySelector('[name*="[details]"]').parentElement;
    
    // Re-render the details input if multiple details exist
    if (inputElement.name.endsWith('[name]')) {
        const productForRender = { name: newName, details: '', quantity: '1', unitPrice: '0' };
        if (matchedProducts.length > 0) {
            productForRender.details = matchedProducts[0].details;
            productForRender.unitPrice = matchedProducts[0].unitPrice;
        }

        const isLiveMode = inputElement.closest('#live-order-form') !== null;
        const allProducts = getAllKnownProducts();
        const productDetailsMap = allProducts.reduce((acc, p) => {
            if (!acc[p.name]) {
                acc[p.name] = [];
            }
            if (p.details) {
                acc[p.name].push(p.details);
            }
            return acc;
        }, {});
        
        const availableDetails = (newName && productDetailsMap[newName]) ? productDetailsMap[newName] : [];
        const index = productItemDiv.querySelector('[name*="[id]"], [name*="[isSelect]"]').name.match(/\[(\d+)\]/)[1];
        
        const detailsInputHtml = (isLiveMode && availableDetails.length > 0)
            ? `<select name="products[${index}][details]" class="mt-1 w-full px-3 py-2 text-sm bg-white text-slate-900 border border-slate-300 rounded-md shadow-sm h-10">
                 <option value="">-- ไม่มีรายละเอียด --</option>
                 ${availableDetails.map(d => `<option value="${d}" ${productForRender.details === d ? 'selected' : ''}>${d}</option>`).join('')}
               </select>`
            : `<input list="details-list-${index}" type="text" name="products[${index}][details]" value="${productForRender.details}" class="mt-1 w-full px-3 py-2 text-sm bg-white ${productForRender.details && productForRender.details.includes('(PreOrder)') ? 'text-red-600 font-semibold' : 'text-slate-900'} border border-slate-300 rounded-md shadow-sm h-10">
               <datalist id="details-list-${index}">
                 ${availableDetails.map(d => `<option value="${d}"></option>`).join('')}
               </datalist>`;
        
        detailsInputContainer.innerHTML = `<label class="block text-xs font-medium text-slate-600">Details</label>${detailsInputHtml}`;
    }

    // Now, find the right product based on name AND details
    const detailsValue = productItemDiv.querySelector('[name*="[details]"]').value;
    let matchedProduct = matchedProducts.find(p => p.details === detailsValue);
    
    // If the name was just changed and the details don't match (e.g. they were just auto-filled)
    // default to the first variant for price/stock display.
    if (!matchedProduct && inputElement.name.endsWith('[name]') && matchedProducts.length > 0) {
        matchedProduct = matchedProducts[0];
    }


    if (matchedProduct) {
        const priceInput = productItemDiv.querySelector('input[name*="[unitPrice]"]');
        if (priceInput) priceInput.value = matchedProduct.unitPrice;

        // Update stock info
        const productSales = calculateProductSales();
        const productKey = getProductKey(matchedProduct);
        const soldQty = productSales[productKey] || 0;
        const managedStock = state.stock[productKey] ?? 0;
        const remainingQty = managedStock - soldQty;
        if (stockInfoSpan) {
            stockInfoSpan.textContent = `(คงเหลือ: ${remainingQty})`;
            stockInfoSpan.classList.remove('text-slate-500', 'text-green-600', 'text-yellow-600', 'text-red-600');
            if (remainingQty < 0) {
                stockInfoSpan.classList.add('text-red-600');
            } else if (remainingQty === 0) {
                stockInfoSpan.classList.add('text-yellow-600');
            } else {
                stockInfoSpan.classList.add('text-green-600');
            }
        }
    } else {
        // Clear stock info if no exact product/detail combination is matched
        if (stockInfoSpan) {
            stockInfoSpan.textContent = '';
            stockInfoSpan.classList.remove('text-green-600', 'text-yellow-600', 'text-red-600');
            stockInfoSpan.classList.add('text-slate-500');
        }
    }

    // After auto-filling, we must update `state.liveProduct` before updating lists.
    const form = inputElement.closest('form');
    if (form && form.id === 'live-order-form') { 
        const updatedLiveProduct = {
            name: form.querySelector('[name="products[0][name]"]')?.value,
            details: form.querySelector('[name="products[0][details]"]')?.value,
            quantity: form.querySelector('[name="products[0][quantity]"]')?.value,
            unitPrice: form.querySelector('[name="products[0][unitPrice]"]')?.value,
        };
        // Silently update state so the next function can read it
        state.liveProduct = updatedLiveProduct;
        
        updateLiveCustomerLists();
        updateLiveProductDetailsDisplay();
    }
}

function handleLiveOrder({ customerName, parcelSize, product }) {
    if (!customerName || !product || !product.name) {
        alert('ข้อมูลไม่ถูกต้องสำหรับการสั่งซื้อ');
        return;
    }

    let currentOrders = JSON.parse(JSON.stringify(state.orders)); // Deep copy
    const existingCustomerOrder = currentOrders.find(o => o.customerName === customerName);

    if (existingCustomerOrder) {
        existingCustomerOrder.products.push({ ...product, id: `product-${Date.now()}` });
        if (parcelSize) {
             existingCustomerOrder.parcelSize = parcelSize;
        }
    } else {
        const newOrder = {
            id: `customer-${encodeURIComponent(customerName)}`,
            customerName: customerName,
            parcelSize: parcelSize,
            products: [{ ...product, id: `product-${Date.now()}` }],
        };
        currentOrders.push(newOrder);
    }
    
    const updatedLiveProduct = {
        name: product.name,
        details: product.details,
        quantity: product.quantity.toString(),
        unitPrice: product.unitPrice.toString()
    };

    setState({
        orders: currentOrders,
        rawCsv: generateCsv(currentOrders),
        liveProduct: updatedLiveProduct,
        confirmationModal: null, // Close modal on confirm
    }, { history: true, save: true, render: true });

    // After re-render, focus on the customer name input.
    setTimeout(() => {
        const customerInput = document.querySelector('#live-order-form [name="customerName"]');
        if (customerInput) {
            customerInput.value = '';
            customerInput.focus();
        }
    }, 0);
}


function findLastIndex(array, predicate) {
    for (let i = array.length - 1; i >= 0; i--) {
        if (predicate(array[i], i, array)) {
            return i;
        }
    }
    return -1;
}

function handleLiveCancelOrder({ customerName, product }) {
    if (!customerName || !product || !product.name) {
        alert('ข้อมูลไม่ถูกต้องสำหรับการยกเลิก');
        return;
    }
    
    let currentOrders = JSON.parse(JSON.stringify(state.orders));
    const orderIndex = currentOrders.findIndex(o => o.customerName === customerName);

    if (orderIndex === -1) {
        alert(`ไม่พบออเดอร์ของลูกค้า: ${customerName}`);
        setState({ confirmationModal: null });
        return;
    }

    const customerOrder = currentOrders[orderIndex];
    const productKeyToCancel = getProductKey(product);
    const productIndexToRemove = findLastIndex(customerOrder.products, p => getProductKey(p) === productKeyToCancel);


    if (productIndexToRemove === -1) {
        alert(`ไม่พบสินค้า '${product.name}${product.details ? ` (${product.details})` : ''}' ในออเดอร์ของ ${customerName}`);
        setState({ confirmationModal: null });
        return;
    }
    
    customerOrder.products.splice(productIndexToRemove, 1);
    
    if (customerOrder.products.length === 0) {
        currentOrders.splice(orderIndex, 1);
    }

    const updatedLiveProduct = {
        name: product.name,
        details: product.details,
        quantity: product.quantity.toString(),
        unitPrice: product.unitPrice.toString(),
    };

    setState({
        orders: currentOrders,
        rawCsv: generateCsv(currentOrders),
        liveProduct: updatedLiveProduct,
        confirmationModal: null,
    }, { history: true, save: true, render: true });
    
    setTimeout(() => {
        const customerInput = document.querySelector('#live-order-form [name="customerName"]');
        if (customerInput) {
            customerInput.value = '';
            customerInput.focus();
        }
    }, 0);
}

function handleSaveOrder(form) {
    const originalOrder = state.editingOrder;
    const formData = new FormData(form);
    const customerName = formData.get('customerName').trim();
    if (!customerName) {
        alert('กรุณาใส่ชื่อลูกค้า');
        return;
    }

    const parcelSize = formData.get('parcelSize');

    const productsFromForm = [];
    const productIndices = [...new Set([...formData.keys()].filter(k => k.startsWith('products['))
        .map(k => k.match(/\[(\d+)\]/)[1]))];

    productIndices.forEach(index => {
        const name = formData.get(`products[${index}][name]`);
        if (name) { // Only add products that have a name
            productsFromForm.push({
                id: formData.get(`products[${index}][id]`),
                name: name,
                details: formData.get(`products[${index}][details]`),
                quantity: parseInt(formData.get(`products[${index}][quantity]`), 10) || 0,
                unitPrice: parseFloat(formData.get(`products[${index}][unitPrice]`)) || 0,
            });
        }
    });

    if (productsFromForm.length === 0) {
        alert('กรุณาเพิ่มสินค้าอย่างน้อย 1 รายการ');
        return;
    }

    let currentOrders = [...state.orders];
    const isNewOrderCreation = !originalOrder.id;

    if (isNewOrderCreation) {
        const existingCustomerOrder = currentOrders.find(o => o.customerName === customerName);

        if (existingCustomerOrder) {
            // Merge with existing order
            const productsToAdd = productsFromForm.map((p, i) => ({ ...p, id: `product-${Date.now()}-${i}` }));
            existingCustomerOrder.products.push(...productsToAdd);
            existingCustomerOrder.parcelSize = parcelSize; // Update parcel size
        } else {
            // Create a new order for a new customer
            const newOrder = {
                id: `customer-${encodeURIComponent(customerName)}`,
                customerName: customerName,
                parcelSize: parcelSize,
                products: productsFromForm.map((p, i) => ({ ...p, id: `product-${Date.now()}-${i}` })),
            };
            currentOrders.push(newOrder);
        }
    } else {
        // Editing an existing order
        const orderIndex = currentOrders.findIndex(o => o.id === originalOrder.id);
        if (orderIndex > -1) {
            const updatedOrder = {
                // Important: Recalculate ID in case customer name changed
                id: `customer-${encodeURIComponent(customerName)}`,
                customerName: customerName,
                parcelSize: parcelSize,
                products: productsFromForm,
            };
            currentOrders[orderIndex] = updatedOrder;
        }
    }

    setState({
        orders: currentOrders,
        rawCsv: generateCsv(currentOrders),
        editingOrder: null,
    }, { history: true, save: true });
}

async function handleSaveProduct(form) {
    const originalProduct = state.editingProduct;
    if (!originalProduct) return;

    const formData = new FormData(form);
    const updatedProductData = {
        name: formData.get('name').trim(),
        details: formData.get('details').trim(),
        unitPrice: parseFloat(formData.get('unitPrice')) || 0,
    };
    const specifications = formData.get('specifications')?.trim();
    const imageFile = formData.get('image');
    const shouldRemoveImage = formData.get('removeImage') === 'true';

    if (!updatedProductData.name) {
        alert('Product name is required.');
        return;
    }

    const originalName = originalProduct.name;
    const newName = updatedProductData.name;
    const newPrice = updatedProductData.unitPrice;
    const newDetails = updatedProductData.details;

    const updatedOrders = JSON.parse(JSON.stringify(state.orders));
    const stockBeforeUpdate = { ...state.stock };

    // Update all products in orders with the original name to the new name and new price.
    updatedOrders.forEach(order => {
        order.products.forEach(p => {
            if (p.name === originalName) {
                p.name = newName;
                p.unitPrice = newPrice;
            }
        });
    });

    // Re-key all stock items that had the original name with the new name and new price.
    const newStock = {};
    Object.keys(stockBeforeUpdate).forEach(oldKey => {
        const [name, details, oldPriceStr] = oldKey.split('|');
        if (name === originalName) {
            const newKey = `${newName}|${details}|${newPrice.toFixed(2)}`;
            newStock[newKey] = (newStock[newKey] || 0) + stockBeforeUpdate[oldKey];
        } else {
            newStock[oldKey] = stockBeforeUpdate[oldKey];
        }
    });

    // Update the details of the specific product that was edited.
    let productFoundAndUpdated = false;
    if (originalProduct.id) {
        for (const order of updatedOrders) {
            const productToUpdate = order.products.find(p => p.id === originalProduct.id);
            if (productToUpdate) {
                productToUpdate.details = newDetails;
                productFoundAndUpdated = true;
                break;
            }
        }
    }

    const originalKey = getProductKey(originalProduct);
    if (stockBeforeUpdate[originalKey] !== undefined && !productFoundAndUpdated) {
        const intermediateKey = `${newName}|${originalProduct.details}|${newPrice.toFixed(2)}`;
        const finalKey = `${newName}|${newDetails}|${newPrice.toFixed(2)}`;

        if (intermediateKey !== finalKey && newStock[intermediateKey] !== undefined) {
            newStock[finalKey] = (newStock[finalKey] || 0) + newStock[intermediateKey];
            delete newStock[intermediateKey];
        }
    }

    // Update product specifications and images, handling name changes.
    const updatedProductSpecs = { ...state.productSpecs };
    if (specifications) {
        updatedProductSpecs[newName] = specifications;
    } else {
        delete updatedProductSpecs[newName];
    }
    if (originalName !== newName && updatedProductSpecs[originalName]) {
        delete updatedProductSpecs[originalName];
    }
    
    const updatedImages = { ...state.productImages };
    if (imageFile && imageFile.size > 0) {
        try {
            const base64Image = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = error => reject(error);
                reader.readAsDataURL(imageFile);
            });
            updatedImages[newName] = base64Image;
             if (originalName !== newName) {
                delete updatedImages[originalName];
            }
        } catch (error) {
            console.error("Error reading image file:", error);
            alert("Could not process the uploaded image. Please try again.");
            return;
        }
    } else if (shouldRemoveImage) {
        delete updatedImages[newName];
    } else if (originalName !== newName && updatedImages[originalName]) {
        updatedImages[newName] = updatedImages[originalName];
        delete updatedImages[originalName];
    }
    
    setState({
        orders: updatedOrders,
        rawCsv: generateCsv(updatedOrders),
        stock: newStock,
        productSpecs: updatedProductSpecs,
        productImages: updatedImages,
        editingProduct: null
    }, { history: true, save: true });
}

async function handleSaveProductImage(form) {
    const formData = new FormData(form);
    const productName = formData.get('name');
    if (!productName) return;

    const imageFile = formData.get('image');
    const shouldRemoveImage = formData.get('removeImage') === 'true';
    const updatedImages = { ...state.productImages };

    if (imageFile && imageFile.size > 0) {
        try {
            const base64Image = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = error => reject(error);
                reader.readAsDataURL(imageFile);
            });
            updatedImages[productName] = base64Image;
        } catch (error) {
            console.error("Error reading image file:", error);
            alert("Could not process the uploaded image. Please try again.");
            return;
        }
    } else if (shouldRemoveImage) {
        delete updatedImages[productName];
    }

    setState({
        productImages: updatedImages,
        editingProductImage: null
    }, { history: true, save: false }); // Images aren't saved to localStorage, so save: false is fine.
}


function handleSaveCustomer(form) {
    const originalCustomer = state.editingCustomer;
    if (!originalCustomer) return;

    const formData = new FormData(form);
    const updatedCustomerData = {
        name: formData.get('name'),
        parcelSize: formData.get('parcelSize'),
    };
    
    const updatedOrders = state.orders.map(order => {
        if (order.customerName === originalCustomer.name) {
            return { ...order, customerName: updatedCustomerData.name, parcelSize: updatedCustomerData.parcelSize };
        }
        return order;
    });

    setState({
        orders: updatedOrders,
        rawCsv: generateCsv(updatedOrders),
        editingCustomer: null
    }, { history: true, save: true });
}

function handleSaveNewCustomer(form) {
    const formData = new FormData(form);
    const customerName = formData.get('name')?.trim();
    const parcelSize = formData.get('parcelSize')?.trim();

    if (!customerName) {
        alert('กรุณากรอกชื่อลูกค้า');
        return;
    }

    const customerExists = state.orders.some(o => o.customerName.toLowerCase() === customerName.toLowerCase());
    if (customerExists) {
        alert('มีลูกค้าชื่อนี้อยู่ในระบบแล้ว');
        return;
    }

    const newOrder = {
        id: `customer-${encodeURIComponent(customerName)}`,
        customerName: customerName,
        parcelSize: parcelSize,
        products: [], // Empty products array
    };
    
    const updatedOrders = [...state.orders, newOrder];
    
    setState({
        orders: updatedOrders,
        rawCsv: generateCsv(updatedOrders),
        isAddingCustomer: false,
    }, { history: true, save: true });
}

function handleSaveStock(form) {
    const formData = new FormData(form);
    const productKey = formData.get('productKey');
    const newStock = parseInt(formData.get('stock'), 10);

    if (productKey && !isNaN(newStock)) {
        const updatedStock = { ...state.stock, [productKey]: newStock };
        setState({ stock: updatedStock, editingStockProduct: null }, { history: true, save: true });
    }
}

function handleSaveStockVariant(form) {
    const formData = new FormData(form);
    const originalProductKey = formData.get('originalProductKey');
    const newDetails = formData.get('newDetails').trim();

    if (!originalProductKey || !newDetails) {
        alert('กรุณากรอกรายละเอียดใหม่');
        return;
    }

    const [name, , priceStr] = originalProductKey.split('|');
    const price = parseFloat(priceStr);

    const newProductKey = `${name}|${newDetails}|${price.toFixed(2)}`;

    if (state.stock[newProductKey] !== undefined || state.orders.some(o => o.products.some(p => getProductKey(p) === newProductKey))) {
        alert('มีสินค้านี้พร้อมรายละเอียดนี้อยู่แล้ว');
        return;
    }

    const updatedStock = { ...state.stock };
    updatedStock[newProductKey] = 0; // Initialize with 0 stock

    // No need to handle specs or images, as they are keyed by name and will be shared automatically.

    // New: Update the live product to select the new detail automatically
    const updatedLiveProduct = {
        ...state.liveProduct,
        details: newDetails,
    };

    setState({
        stock: updatedStock,
        addingStockVariantFrom: null,
        liveProduct: updatedLiveProduct, // Update the live view product
    }, { history: true, save: true });
}

function handleSaveNewStock(form) {
    const formData = new FormData(form);
    const product = {
        name: formData.get('name').trim(),
        details: formData.get('details').trim(),
        unitPrice: 0,
    };
    const stockQuantity = 0;

    if (!product.name) {
        alert('Please fill in all required fields correctly.');
        return;
    }

    const productKey = getProductKey(product);
    const updatedStock = { ...state.stock, [productKey]: stockQuantity };

    const newLiveProduct = {
        name: product.name,
        details: product.details,
        unitPrice: product.unitPrice.toString(),
        quantity: '1',
    };
    
    setState({
        stock: updatedStock,
        isAddingStockItem: false,
        liveProduct: newLiveProduct,
    }, { history: true, save: true });
}


function handleConfirmPrint() {
    const content = state.printPreviewContent?.html;
    if (!content) {
        console.error("Printing failed: No content was found to print.");
        alert("Could not print because the preview content is missing.");
        return;
    }

    // Prepare the back button and its styles
    const backButtonStyles = `
      <style>
        .print-controls {
          position: fixed;
          top: 1rem;
          left: 1rem;
          z-index: 9999;
        }
        .print-controls button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          font-size: 1rem;
          font-family: inherit;
          font-weight: 600;
          background-color: #4f46e5;
          color: white;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1);
          transition: background-color 0.2s, box-shadow 0.2s;
        }
        .print-controls button:hover {
          background-color: #4338ca;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
        }
        @media print {
          .print-controls {
            display: none !important;
          }
        }
      </style>
    `;

    const backButtonElement = `
      <div class="print-controls">
        <button onclick="window.close()" aria-label="กลับไปหน้าหลัก">
          &larr; กลับไปหน้าหลัก
        </button>
      </div>
    `;

    // Inject the button and styles into the HTML content
    let modifiedContent = content;
    if (content.includes('</head>')) {
        modifiedContent = modifiedContent.replace('</head>', `${backButtonStyles}</head>`);
    }
    if (content.includes('<body>')) {
        const bodyTagIndex = modifiedContent.toLowerCase().indexOf('<body>');
        const insertPosition = bodyTagIndex + '<body>'.length;
        modifiedContent = modifiedContent.slice(0, insertPosition) + backButtonElement + modifiedContent.slice(insertPosition);
    }

    try {
        const printWindow = window.open('', '_blank');
        if (!printWindow) {
            alert("Could not open print window. Please disable your pop-up blocker and try again.");
            return;
        }

        printWindow.document.write(modifiedContent);
        printWindow.document.close();
        
        printWindow.focus();
        printWindow.print();
    } catch (e) {
        console.error("Printing failed with an error:", e);
        alert("An unexpected error occurred while trying to print. Please check the browser console for more details.");
    }
}


// --- SELECTION LOGIC ---
function handleToggleSelectAllOrders(isChecked) {
    setState({ selectedOrderIds: isChecked ? new Set(state.orders.map(o => o.id)) : new Set() });
}

function handleToggleOrderSelection(orderId) {
    const newSelection = new Set(state.selectedOrderIds);
    if (newSelection.has(orderId)) {
        newSelection.delete(orderId);
    } else {
        newSelection.add(orderId);
    }
    setState({ selectedOrderIds: newSelection });
}

function handleToggleSelectAllProductItems(isChecked) {
    if (!isChecked) {
        setState({ selectedProductSummaryItems: new Set() });
        return;
    }
    const allCustomerKeys = new Set();
    const productSummary = calculateProductSummary();
    Object.entries(productSummary).forEach(([productName, productData]) => {
        Object.entries(productData.variations).forEach(([variationName, variationData]) => {
            variationData.customers.forEach((customer, custIndex) => {
                allCustomerKeys.add(`${productName}|${variationName}|${customer.customerName}|${custIndex}`);
            });
        });
    });
    setState({ selectedProductSummaryItems: allCustomerKeys });
}

function handleToggleProductSummaryItem(key) {
    const newSelection = new Set(state.selectedProductSummaryItems);
    if (newSelection.has(key)) {
        newSelection.delete(key);
    } else {
        newSelection.add(key);
    }
    setState({ selectedProductSummaryItems: newSelection });
}

// --- STOCK DEDUCTION ---
function handlePrintAndDeduct() {
    const { orders } = state.printPreviewContent;
    if (!orders || orders.length === 0) return;

    const requiredStock = {};
    for (const order of orders) {
        for (const product of order.products) {
            const key = getProductKey(product);
            requiredStock[key] = (requiredStock[key] || 0) + product.quantity;
        }
    }

    const insufficientItems = [];
    for (const key in requiredStock) {
        const available = state.stock[key] ?? 0;
        if (available < requiredStock[key]) {
            const [name, details] = key.split('|');
            insufficientItems.push(`${name} ${details ? `(${details})` : ''} (Required: ${requiredStock[key]}, Available: ${available})`);
        }
    }

    if (insufficientItems.length > 0) {
        alert(`Cannot fulfill order due to insufficient stock:\n\n${insufficientItems.join('\n')}`);
        return;
    }

    const newStock = { ...state.stock };
    for (const key in requiredStock) {
        newStock[key] = (newStock[key] ?? 0) - requiredStock[key];
    }
    
    handleConfirmPrint(); // Opens print dialog
    setState({ stock: newStock, printPreviewContent: null }, { save: true, history: true });
}


// --- PRINTING AND EXPORTING ---

function handlePrintOrder(orderId) {
    const order = state.orders.find(o => o.id === orderId);
    if (!order) return;
    const ordersToPrint = [order];

    const singleColumnThreshold = 4;
    let productsHtml;
    let bodyClass = '';

    const generateTableBody = (products) => {
        return products.map(product => `
            <tr>
              <td>
                <div class="product-name">${product.name}</div>
                ${product.details ? `<div class="product-details">${product.details}</div>` : ''}
              </td>
              <td class="text-center">${product.quantity}</td>
              <td class="text-right">${product.unitPrice.toFixed(2)}</td>
              <td class="text-right">${(product.quantity * product.unitPrice).toFixed(2)}</td>
            </tr>
        `).join('');
    };
    
    const tableHeaderHtml = `
      <thead>
        <tr>
          <th>Product</th>
          <th class="text-center">Qty</th>
          <th class="text-right">Price</th>
          <th class="text-right">Subtotal</th>
        </tr>
      </thead>
    `;
    
    const tableFooterHtml = `
      <tfoot>
        <tr>
            <th colspan="3" class="text-right" style="padding-top: 1.5rem;">Shipping</th>
            <td class="text-right shipping-value-single">&nbsp;</td>
        </tr>
        <tr class="total-row">
            <th colspan="3">Total</th>
            <td class="text-right">&nbsp;</td>
        </tr>
      </tfoot>
    `;

    const multiColumnTableFooterHtml = `
        <tfoot>
            <tr class="summary-row">
                <th class="shipping-label">Shipping</th>
                <td class="shipping-value-multi">&nbsp;</td>
                <th colspan="2" class="total-label">Total</th>
            </tr>
            <tr>
                 <td colspan="4" class="total-underline">&nbsp;</td>
            </tr>
        </tfoot>
    `;
    
    const colGroupHtml = `
      <colgroup>
        <col style="width: 50%;">
        <col style="width: 15%;">
        <col style="width: 15%;">
        <col style="width: 20%;">
      </colgroup>
    `;

    if (order.products.length > singleColumnThreshold) {
        bodyClass = 'multi-column';
        const splitIndex = Math.ceil(order.products.length / 2);
        const leftProducts = order.products.slice(0, splitIndex);
        const rightProducts = order.products.slice(splitIndex);

        productsHtml = `
            <div class="product-columns">
                <div class="column">
                    <table>
                        ${colGroupHtml}
                        ${tableHeaderHtml}
                        <tbody>
                            ${generateTableBody(leftProducts)}
                        </tbody>
                    </table>
                </div>
                <div class="column">
                    <table>
                        ${colGroupHtml}
                        ${tableHeaderHtml}
                        <tbody>
                            ${generateTableBody(rightProducts)}
                        </tbody>
                    </table>
                </div>
            </div>
            <table class="summary-table">
              <colgroup>
                <col style="width: 15%;">
                <col style="width: 35%;">
                <col style="width: 30%;">
                <col style="width: 20%;">
              </colgroup>
              ${multiColumnTableFooterHtml}
            </table>
        `;
    } else {
        productsHtml = `
            <table>
                ${colGroupHtml}
                ${tableHeaderHtml}
                <tbody>
                    ${generateTableBody(order.products)}
                </tbody>
                ${tableFooterHtml}
            </table>
        `;
    }

    const printContent = `
      <html>
        <head>
          <title>Order - ${order.customerName}</title>
          <style>
            body { 
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
              margin: 0.2rem; 
              color: #1E293B;
            }
            .customer-name { font-size: 1.875rem; font-weight: 700; color: #4338CA; margin: 0; }
            .parcel-size { font-size: 1rem; color: #64748B; margin-top: 0.25rem; }
            table { width: 100%; border-collapse: collapse; margin-top: 1.5rem; }
            th, td { padding: 0.5rem; text-align: left; vertical-align: top; }
            thead th { border-bottom: 1px solid #E2E8F0; }
            tbody tr { border-bottom: 1px dashed #cbd5e1; }
            th { font-weight: 500; color: #64748B; text-transform: none; font-size: 12px; }
            td { font-size: 12px; }
            tfoot th, tfoot td { font-size: 14px; border-bottom: none; padding-top: 0.5rem; padding-bottom: 0.5rem; }
            .product-name { word-break: break-word; }
            .product-details { font-size: 10px; color: #64748B; }
            .text-right { text-align: right; }
            .text-center { text-align: center; }
            .shipping-value-single { border-bottom: 2px dotted #9ca3af; }
            .total-row th, .total-row td { font-weight: 700; color: #1E293B; border-top: none; border-bottom: 3px double #1E293B; padding-top: 0.75rem; padding-bottom: 0.75rem; font-size: 20px; }
            
            /* Styles for multi-column view */
            .multi-column .product-columns {
                display: flex;
                gap: 1.5rem;
                align-items: flex-start;
            }
            .multi-column .column {
                flex: 1;
                min-width: 0;
            }
            .multi-column .column table {
                margin-top: 1.5rem;
            }
            .multi-column .column table thead th {
                 border-bottom: 1px solid #94a3b8; /* a bit darker for separation */
            }
            .multi-column .summary-table {
                margin-top: 0; /* tfoot is in its own table now */
            }
            
            /* Styles for multi-column footer */
            .summary-row th, .summary-row td {
                padding-top: 1.5rem;
                border-bottom: none;
                vertical-align: baseline;
            }
            .shipping-label {
                font-weight: 500;
                color: #64748B;
                font-size: 14px;
                text-align: left;
            }
            .shipping-value-multi {
                border-bottom: 2px dotted #9ca3af;
            }
            .total-label {
                font-weight: 700;
                color: #1E293B;
                font-size: 20px;
                text-align: left;
                padding-left: 0.5rem;
            }
            .total-underline {
                border-bottom: 3px double #1E293B;
                padding: 0;
                height: 0.75rem;
            }
            
            @media print { body { margin: 0.2rem; } }
          </style>
        </head>
        <body class="${bodyClass}">
          <h1 class="customer-name">${order.customerName}</h1>
          <p class="parcel-size">Parcel Size: ${order.parcelSize}</p>
          ${productsHtml}
        </body>
      </html>`;
    openPrintWindow(printContent, `Order - ${order.customerName}`, ordersToPrint);
}

function generatePrintContentForMultipleOrders(ordersToPrint) {
    const generateOrderCardHtml = (order) => {
        const productCount = order.products.length;
        const singleColumnThreshold = 4;
        const cardTypeClass = productCount > singleColumnThreshold ? 'large-order' : 'small-order';

        if (productCount <= singleColumnThreshold) {
            // SINGLE-COLUMN LAYOUT for small orders
            return `
                <div class="order-card ${cardTypeClass}">
                    <h1 class="customer-name">${order.customerName}</h1>
                    <p class="parcel-size">Parcel Size: ${order.parcelSize}</p>
                    <table>
                        <colgroup>
                            <col style="width: 50%;">
                            <col style="width: 15%;">
                            <col style="width: 15%;">
                            <col style="width: 20%;">
                        </colgroup>
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th class="text-center">Qty</th>
                                <th class="text-right">Price</th>
                                <th class="text-right">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${order.products.map(product => `
                            <tr>
                                <td>
                                <div class="product-name">${product.name}</div>
                                ${product.details ? `<div class="product-details">${product.details}</div>` : ''}
                                </td>
                                <td class="text-center">${product.quantity}</td>
                                <td class="text-right">${product.unitPrice.toFixed(2)}</td>
                                <td class="text-right">${(product.quantity * product.unitPrice).toFixed(2)}</td>
                            </tr>
                            `).join('')}
                        </tbody>
                        <tfoot>
                            <tr>
                                <th colspan="3" class="text-right" style="padding-top: 0.75rem;">Shipping</th>
                                <td class="text-right shipping-value-single">&nbsp;</td>
                            </tr>
                            <tr class="total-row">
                                <th colspan="3">Total</th>
                                <td class="text-right">&nbsp;</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>`;
        } else {
            // INTERNAL TWO-COLUMN LAYOUT for large orders
            const splitIndex = Math.ceil(productCount / 2);
            const leftProducts = order.products.slice(0, splitIndex);
            const rightProducts = order.products.slice(splitIndex);

            return `
                <div class="order-card ${cardTypeClass}">
                    <h1 class="customer-name">${order.customerName}</h1>
                    <p class="parcel-size">Parcel Size: ${order.parcelSize}</p>
                    <div class="product-columns">
                        <div class="column">
                            <table>
                                <colgroup><col style="width: 50%;"><col style="width: 15%;"><col style="width: 15%;"><col style="width: 20%;"></colgroup>
                                <thead><tr><th>Product</th><th class="text-center">Qty</th><th class="text-right">Price</th><th class="text-right">Subtotal</th></tr></thead>
                                <tbody>${leftProducts.map(p=>`<tr><td><div class="product-name">${p.name}</div>${p.details?`<div class="product-details">${p.details}</div>`:''}</td><td class="text-center">${p.quantity}</td><td class="text-right">${p.unitPrice.toFixed(2)}</td><td class="text-right">${(p.quantity*p.unitPrice).toFixed(2)}</td></tr>`).join('')}</tbody>
                            </table>
                        </div>
                        <div class="column">
                            <table>
                                <colgroup><col style="width: 50%;"><col style="width: 15%;"><col style="width: 15%;"><col style="width: 20%;"></colgroup>
                                <thead><tr><th>Product</th><th class="text-center">Qty</th><th class="text-right">Price</th><th class="text-right">Subtotal</th></tr></thead>
                                <tbody>${rightProducts.map(p=>`<tr><td><div class="product-name">${p.name}</div>${p.details?`<div class="product-details">${p.details}</div>`:''}</td><td class="text-center">${p.quantity}</td><td class="text-right">${p.unitPrice.toFixed(2)}</td><td class="text-right">${(p.quantity*p.unitPrice).toFixed(2)}</td></tr>`).join('')}</tbody>
                            </table>
                        </div>
                    </div>
                    <table class="summary-table">
                        <colgroup><col style="width: 15%;"><col style="width: 35%;"><col style="width: 30%;"><col style="width: 20%;"></colgroup>
                        <tfoot>
                            <tr class="summary-row">
                                <th class="shipping-label">Shipping</th>
                                <td class="shipping-value-multi">&nbsp;</td>
                                <th colspan="2" class="total-label">Total</th>
                            </tr>
                            <tr>
                                <td colspan="4" class="total-underline">&nbsp;</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>`;
        }
    };

    const smallOrders = ordersToPrint.filter(o => o.products.length <= 4);
    const largeOrders = ordersToPrint.filter(o => o.products.length > 4);
    smallOrders.sort((a, b) => a.customerName.localeCompare(b.customerName, 'th'));
    largeOrders.sort((a, b) => a.customerName.localeCompare(b.customerName, 'th'));

    const smallOrderPairs = [];
    for (let i = 0; i < smallOrders.length; i += 2) {
        smallOrderPairs.push(smallOrders.slice(i, i + 2));
    }

    const allCardsHtml = [
        ...largeOrders.map(order => generateOrderCardHtml(order)),
        ...smallOrderPairs.map(pair => `
            <div class="small-order-pair">
                ${generateOrderCardHtml(pair[0])}
                ${pair.length > 1 ? generateOrderCardHtml(pair[1]) : '<div class="order-card empty"></div>'}
            </div>
        `).join('')
    ].join('');

    return `
      <html>
        <head>
          <title>Selected Orders</title>
          <style>
            body { 
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; 
              margin: 0; 
              padding: 0.2rem; 
              color: #1E293B; 
              background: #f1f5f9; 
            }
            .page-container { 
              display: flex; 
              flex-direction: column; 
            }
            .order-card { 
              background: white; 
              border: 1px solid #E2E8F0; 
              border-radius: 0.5rem; 
              padding: 0.75rem; 
              break-inside: avoid; 
            }
            .small-order-pair { 
              display: grid; 
              grid-template-columns: 1fr 1fr; 
              gap: 0.5rem; 
              break-inside: avoid; 
              margin-bottom: 0.5rem; 
            }
            .small-order-pair .order-card { 
              margin-bottom: 0; 
            }
            .large-order { 
              margin-bottom: 0.5rem; 
            }
            .customer-name { font-size: 1.25rem; font-weight: 700; color: #4338CA; margin: 0; }
            .parcel-size { font-size: 0.875rem; color: #64748B; margin-top: 0.1rem; }
            table { width: 100%; border-collapse: collapse; margin-top: 0.75rem; }
            th, td { padding: 0.25rem; text-align: left; vertical-align: top; font-size: 10px; }
            thead th { border-bottom: 1px solid #E2E8F0; font-weight: 500; color: #64748B; text-transform: none; }
            tbody tr { border-bottom: 1px dashed #cbd5e1; }
            tfoot th, tfoot td { font-size: 11px; border-bottom: none; padding-top: 0.25rem; }
            .product-name { word-break: break-word; }
            .product-details { font-size: 9px; color: #64748B; }
            .text-right { text-align: right; }
            .text-center { text-align: center; }
            .shipping-value-single { border-bottom: 1px dotted #9ca3af; }
            .total-row th, .total-row td { font-weight: 700; border-top: none; border-bottom: 2px double #1E293B; padding-top: 0.3rem; padding-bottom: 0.3rem; font-size: 14px; }
            .product-columns { display: flex; gap: 1rem; align-items: flex-start; }
            .column { flex: 1; min-width: 0; }
            .column table { margin-top: 0.75rem; }
            .summary-table { margin-top: 0; }
            .summary-row th, .summary-row td { padding-top: 0.75rem; border-bottom: none; vertical-align: baseline; }
            .shipping-label { font-weight: 500; color: #64748B; font-size: 11px; text-align: left; }
            .shipping-value-multi { border-bottom: 1px dotted #9ca3af; }
            .total-label { font-weight: 700; color: #1E293B; font-size: 14px; text-align: left; padding-left: 0.25rem; }
            .total-underline { border-bottom: 2px double #1E293B; padding: 0; height: 0.4rem; }
            @media print { 
              body { background: none; } 
              .order-card { box-shadow: none; border: 1px solid #cbd5e1;} 
            }
          </style>
        </head>
        <body>
            <div class="page-container">${allCardsHtml}</div>
        </body>
      </html>`;
}

function handlePrintSelectedOrders() {
    const ordersToPrint = state.orders.filter(o => state.selectedOrderIds.has(o.id));
    if (ordersToPrint.length === 0) return;
    const printContent = generatePrintContentForMultipleOrders(ordersToPrint);
    openPrintWindow(printContent, 'Selected Orders', ordersToPrint);
}

function calculateProductSummary() {
    const summary = {};
    state.orders.forEach(order => {
        order.products.forEach(product => {
            if (!summary[product.name]) {
                summary[product.name] = {
                    totalQuantity: 0,
                    variations: {}
                };
            }
            const variationKey = product.details || '(No Details)';
            if (!summary[product.name].variations[variationKey]) {
                summary[product.name].variations[variationKey] = {
                    subtotal: 0,
                    customers: []
                };
            }
            summary[product.name].totalQuantity += product.quantity;
            summary[product.name].variations[variationKey].subtotal += product.quantity;
            summary[product.name].variations[variationKey].customers.push({
                customerName: order.customerName,
                quantity: product.quantity
            });
        });
    });
    return summary;
}

function handlePrintProductSummary(productName) {
    const productSummary = calculateProductSummary()[productName];
    if (!productSummary) return;

    const printContent = `
        <html>
            <head>
                <title>Summary - ${productName}</title>
                <style>
                  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; margin: 2rem; }
                  h1 { font-size: 2rem; }
                  h2 { font-size: 1.5rem; border-bottom: 1px solid #ccc; padding-bottom: 0.5rem; }
                  ul { list-style: none; padding: 0; }
                  li { display: flex; justify-content: space-between; padding: 0.25rem 0; }
                </style>
            </head>
            <body>
                <h1>${productName}</h1>
                <h2>Total: ${productSummary.totalQuantity}</h2>
                ${Object.entries(productSummary.variations).map(([variation, data]) => `
                    <div>
                        <h3>${variation} (Total: ${data.subtotal})</h3>
                        <ul>
                            ${data.customers.map(c => `<li><span>${c.customerName}</span><span>${c.quantity}</span></li>`).join('')}
                        </ul>
                    </div>
                `).join('')}
            </body>
        </html>`;

    openPrintWindow(printContent, `Summary - ${productName}`, null);
}

function handlePrintAllSelectedSlips() {
    const ordersMap = new Map();
    state.orders.forEach(order => {
        ordersMap.set(order.customerName, order);
    });

    const selectedOrdersToPrint = new Map();
    state.selectedProductSummaryItems.forEach(key => {
        const [productName, variationName, customerName, custIndex] = key.split('|');
        const originalOrder = ordersMap.get(customerName);
        if (!originalOrder) return;
        
        const productSummary = calculateProductSummary();
        const variation = productSummary[productName]?.variations[variationName];
        if (!variation) return;

        const customerInfo = variation.customers[parseInt(custIndex)];
        if (!customerInfo) return;

        const product = {
            name: productName,
            details: variationName === '(No Details)' ? '' : variationName,
            quantity: customerInfo.quantity,
            // Price is tricky here, let's find it from any product with the same name and details
            unitPrice: state.orders.flatMap(o => o.products).find(p => p.name === productName && (p.details || '(No Details)') === variationName)?.unitPrice || 0
        };

        if (!selectedOrdersToPrint.has(customerName)) {
            selectedOrdersToPrint.set(customerName, {
                id: originalOrder.id,
                customerName: customerName,
                parcelSize: originalOrder.parcelSize,
                products: []
            });
        }
        selectedOrdersToPrint.get(customerName).products.push(product);
    });

    const ordersToPrint = Array.from(selectedOrdersToPrint.values());
    if (ordersToPrint.length === 0) return;
    
    const printContent = generatePrintContentForMultipleOrders(ordersToPrint);
    openPrintWindow(printContent, 'Selected Item Slips', ordersToPrint);
}

function handleDownloadSelectedCsv() {
    const selectedItems = [];
    const productSummary = calculateProductSummary();

    state.selectedProductSummaryItems.forEach(key => {
        const [productName, variationName, customerName, custIndexStr] = key.split('|');
        const custIndex = parseInt(custIndexStr, 10);
        
        const variationData = productSummary[productName]?.variations[variationName];
        if (!variationData) return;

        const customerData = variationData.customers[custIndex];
        if (!customerData) return;

        const order = state.orders.find(o => o.customerName === customerName);
        const product = order?.products.find(p => p.name === productName && (p.details || '(No Details)') === variationName);

        if (order && product) {
            selectedItems.push({
                customer_name: customerName,
                parcelSize: order.parcelSize,
                product_name: productName,
                details: variationName === '(No Details)' ? '*' : variationName,
                unit_price: product.unitPrice.toFixed(2),
                quantity: customerData.quantity
            });
        }
    });

    if (selectedItems.length === 0) {
        alert("No items selected or data is inconsistent.");
        return;
    }

    const header = 'customer_name,parcelSize,product_name,details,unit_price,quantity';
    const rows = selectedItems.map(item =>
        [
            item.customer_name,
            item.parcelSize,
            item.product_name,
            item.details,
            item.unit_price,
            item.quantity
        ].join(',')
    );

    const csvContent = [header, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);

    const today = new Date();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const filename = `Selected_Orders_${month}${day}.csv`;

    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}


function loadData() {
  let loadedState = {};
  try {
    const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      loadedState.rawCsv = parsedData.rawCsv || INITIAL_CSV_DATA;
      loadedState.orders = parseCsv(loadedState.rawCsv);
      loadedState.stock = parsedData.stock || {};
      loadedState.productSpecs = parsedData.productSpecs || {};
    } else {
      loadedState.rawCsv = INITIAL_CSV_DATA;
      loadedState.orders = parseCsv(INITIAL_CSV_DATA);
      loadedState.stock = {};
      loadedState.productSpecs = {};
    }

    const savedSpecHelpers = localStorage.getItem(SPEC_HELPERS_LOCAL_STORAGE_KEY);
    const customHelpers = savedSpecHelpers ? JSON.parse(savedSpecHelpers) : [];
    loadedState.specHelpers = [...DEFAULT_SPEC_HELPERS, ...customHelpers];
    
  } catch (e) {
    console.error("Could not load data from localStorage", e);
    loadedState.rawCsv = INITIAL_CSV_DATA;
    loadedState.orders = parseCsv(INITIAL_CSV_DATA);
    loadedState.stock = {};
    loadedState.productSpecs = {};
    loadedState.specHelpers = DEFAULT_SPEC_HELPERS;
  }
  
  // Images are not persisted, initialize as empty.
  loadedState.productImages = {};

  setState(loadedState, { render: false });
}

function init() {
  loadData();
  renderApp();
  setupEventListeners();
}

init();
