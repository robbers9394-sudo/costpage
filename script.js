const columns = [
  { key: "product", label: "상품명", className: "cell-input cell-input--name", type: "text" },
  { key: "retailPrice", label: "정가", className: "cell-input", type: "text", inputMode: "numeric", format: "currency" },
  { key: "price", label: "판매가", className: "cell-input", type: "text", inputMode: "numeric", format: "currency" },
  { key: "fee", label: "수수료", className: "cell-input", type: "text", inputMode: "numeric", format: "currency" },
  { key: "cost", label: "원가", className: "cell-input", type: "text", inputMode: "numeric", format: "currency" },
  { key: "costVat", label: "원가(VAT)", className: "cell-input", type: "text", inputMode: "numeric", format: "currency" },
  { key: "packaging", label: "포장비", className: "cell-input", type: "text", inputMode: "numeric", format: "currency" },
  { key: "delivery", label: "택배비", className: "cell-input", type: "text", inputMode: "numeric", format: "currency" },
  { key: "vat", label: "부가세", className: "cell-input", type: "text", inputMode: "numeric", format: "currency" },
  { key: "grossMargin", label: "판매마진", className: "cell-input", type: "text", inputMode: "numeric", format: "currency" },
  { key: "marginRate", label: "마진율", className: "cell-input", type: "text", inputMode: "decimal", format: "percent" },
  { key: "incomeTax", label: "종소세", className: "cell-input", type: "text", inputMode: "numeric", format: "currency" },
  { key: "operatingProfit", label: "영업이익", className: "cell-input", type: "text", inputMode: "numeric", format: "currency" },
  { key: "profitRate", label: "이익률", className: "cell-input", type: "text", inputMode: "decimal", format: "percent" },
  { key: "bepRoas", label: "BEP ROAS", className: "cell-input", type: "text", inputMode: "decimal", format: "percent" }
];

const tableBody = document.querySelector("#margin-table-body");
const marginTableGrid = document.querySelector("#margin-table-grid");
const marginAddRowButton = document.querySelector("#margin-add-row");
const rowLockRailBody = document.querySelector("#row-lock-rail-body");
const appPagePanels = document.querySelectorAll("[data-app-page]");
const appPagePrev = document.querySelector("#app-page-prev");
const appPageNext = document.querySelector("#app-page-next");
const marginSnapshotSaveButton = document.querySelector("#margin-snapshot-save");
const savedSheetsOpenButton = document.querySelector("#saved-sheets-open");
const snapshotModal = document.querySelector("#snapshot-modal");
const snapshotModalCloseButton = document.querySelector("#snapshot-modal-close");
const snapshotList = document.querySelector("#snapshot-list");
const snapshotPreview = document.querySelector("#snapshot-preview");
const snapshotModalCloseTargets = document.querySelectorAll("[data-snapshot-close]");
const snapshotSection = document.querySelector(".snapshot-section");
const calculatorTabButtons = document.querySelectorAll("[data-calculator-tab]");
const calculatorPanels = document.querySelectorAll("[data-calculator-panel]");
const fabricSubtabButtons = document.querySelectorAll("[data-fabric-subtab]");
const fabricSubpanels = document.querySelectorAll("[data-fabric-subpanel]");
const fabricTableBody = document.querySelector("#fabric-table-body");
const fabricAddRowButton = document.querySelector("#fabric-add-row");
const ribTableBody = document.querySelector("#rib-table-body");
const ribAddRowButton = document.querySelector("#rib-add-row");
const sewingTableBody = document.querySelector("#sewing-table-body");
const sewingAddRowButton = document.querySelector("#sewing-add-row");
const printingTableBody = document.querySelector("#printing-table-body");
const printingAddRowButton = document.querySelector("#printing-add-row");
const costingTableBody = document.querySelector("#costing-table-body");
const costingAddRowButton = document.querySelector("#costing-add-row");
const orderTabButtons = document.querySelectorAll("[data-order-tab]");
const orderPanels = document.querySelectorAll("[data-order-panel]");
const orderFabricItemSelect = document.querySelector("#order-fabric-item-select");
const orderFabricHeader = document.querySelector("#order-fabric-header");
const orderFabricBodyNameInput = document.querySelector("#order-fabric-body-name");
const orderFabricBodyColorInput = document.querySelector("#order-fabric-body-color");
const orderFabricSleeveNameInput = document.querySelector("#order-fabric-sleeve-name");
const orderFabricSleeveColorInput = document.querySelector("#order-fabric-sleeve-color");
const orderFabricRibNameInput = document.querySelector("#order-fabric-rib-name");
const orderFabricRibColorInput = document.querySelector("#order-fabric-rib-color");
const orderFabricMQtyInput = document.querySelector("#order-fabric-m-qty");
const orderFabricLQtyInput = document.querySelector("#order-fabric-l-qty");
const orderFabricTotalQty = document.querySelector("#order-fabric-total-qty");
const orderFabricSizeLabel1 = document.querySelector("#order-fabric-size-label-1");
const orderFabricSizeLabel2 = document.querySelector("#order-fabric-size-label-2");
const orderFabricSizeTotalLabel = document.querySelector("#order-fabric-size-total-label");
const orderFabricBodyM = document.querySelector("#order-fabric-body-m");
const orderFabricBodyL = document.querySelector("#order-fabric-body-l");
const orderFabricBodyTotal = document.querySelector("#order-fabric-body-total");
const orderFabricSleeveRow = document.querySelector("#order-fabric-sleeve-row");
const orderFabricSleeveM = document.querySelector("#order-fabric-sleeve-m");
const orderFabricSleeveL = document.querySelector("#order-fabric-sleeve-l");
const orderFabricSleeveTotal = document.querySelector("#order-fabric-sleeve-total");
const orderFabricSleeveLabel = orderFabricSleeveRow instanceof HTMLTableRowElement
  ? orderFabricSleeveRow.querySelector("th")
  : null;
const orderFabricRibM = document.querySelector("#order-fabric-rib-m");
const orderFabricRibL = document.querySelector("#order-fabric-rib-l");
const orderFabricRibTotal = document.querySelector("#order-fabric-rib-total");
const orderFabricJoinedMeta = document.querySelector(".order-fabric-joined-meta");
const orderFabricBodyRow = orderFabricBodyM instanceof HTMLElement ? orderFabricBodyM.closest("tr") : null;
const orderFabricRibRow = orderFabricRibM instanceof HTMLElement ? orderFabricRibM.closest("tr") : null;
const orderFabricTableBody = orderFabricBodyRow instanceof HTMLTableRowElement ? orderFabricBodyRow.parentElement : null;
const orderFabricUndoPage3Button = document.querySelector("#order-fabric-undo-page3");
const orderFabricSavePage3Button = document.querySelector("#order-fabric-save-page3");
const orderRequestVendorInput = document.querySelector("#order-request-vendor");
const orderRequestDate = document.querySelector("#order-request-date");
const orderRequestTableBody = document.querySelector("#order-request-table-body");
const orderRequestPresetYoungjinButton = document.querySelector("#order-request-preset-youngjin");
const orderRequestResetButton = document.querySelector("#order-request-reset");
const orderRequestPaper = document.querySelector(".order-request-sheet__paper");
const orderSheetSaveButton = document.querySelector("#order-sheet-save");
const orderSheetSnapshotList = document.querySelector("#order-sheet-snapshot-list");
const orderSheetSnapshotPreview = document.querySelector("#order-sheet-snapshot-preview");
const orderCompanyInputs = {
  name: document.querySelector("#order-company-name"),
  businessNumber: document.querySelector("#order-company-business-number"),
  ceo: document.querySelector("#order-company-ceo"),
  address: document.querySelector("#order-company-address"),
  manager: document.querySelector("#order-company-manager"),
  managerPhone: document.querySelector("#order-company-manager-phone"),
  taxEmail: document.querySelector("#order-company-tax-email"),
  businessType: document.querySelector("#order-company-business-type")
};
const platformSelector = document.querySelector("#platform-selector");
const discountSelector = document.querySelector("#discount-selector");
const taxRateSelector = document.querySelector("#tax-rate-selector");
const columnToggle = document.querySelector("#column-toggle");
const feeBoardPlatformInputs = document.querySelectorAll(".fee-board__input--platform");
const feeBoardPercentInputs = document.querySelectorAll(".fee-board__input--percent");
const feeBoardRows = document.querySelectorAll(".fee-board__row:not(.fee-board__row--head)");
const storageKey = "defyclubrobbers-margin-sheet";
const totalAppPages = appPagePanels.length || 1;
const discountRates = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
const incomeTaxRates = [15, 24];
const hideableColumns = ["fee", "cost", "costVat", "packaging", "delivery"];
let autosizeMeasureNode = null;

let rowData = [];

let currentPage = 1;
let currentAppPage = 1;
let currentCalculatorTab = "fabric";
let currentFabricSubtab = "body";
let currentOrderTab = "fabric";
let selectedOrderFabricItem = "반팔";
let orderFabricMeta = {
  bodyFabric: "",
  bodyColor: "",
  sleeveFabric: "",
  sleeveColor: "",
  ribFabric: "",
  ribColor: ""
};
let orderRequestVendor = "블루텍스타일";
let orderCompanyInfo = {
  name: "윌링투페이(willingtopay)",
  businessNumber: "809-24-00887",
  ceo: "이종호, 안대식",
  address: "서울특별시 동대문구 장안동 438-15 2층",
  manager: "이종호",
  managerPhone: "010-3721-7257",
  taxEmail: "willingtopaytax@gmail.com",
  businessType: "소매업 / 전자상거래 소매업"
};
let orderRequestRows = [];
let orderRequestHistory = [];
let savedOrderSheetSnapshots = [];
let currentOrderSheetSnapshotId = null;
let orderFabricQuantities = {
  m: "",
  l: ""
};
let selectedPlatformIndex = 0;
let selectedDiscountRate = null;
let selectedIncomeTaxRate = null;
let draggingRowIndex = null;
let fabricDraggingTableKey = null;
let fabricDraggingRowIndex = null;
let fabricRows = [];
let ribRows = [];
let sewingDraggingRowIndex = null;
let sewingRows = [];
let printingDraggingRowIndex = null;
let printingRows = [];
let costingDraggingRowIndex = null;
let costingRows = [];
let savedMarginSnapshots = [];
let currentSnapshotId = null;
const columnVisibility = {
  fee: true,
  cost: true,
  costVat: true,
  packaging: true,
  delivery: true
};

function createFabricRowData() {
  return {
    vendor: "",
    fabric: "",
    kgPerYd: "",
    yd: "",
    unitPrice: "",
    ydUnitPrice: ""
  };
}

function createOrderRequestRowData(row = {}) {
  return {
    fabricName: typeof row.fabricName === "string" ? row.fabricName : "",
    color: typeof row.color === "string" ? row.color : "",
    yd: typeof row.yd === "string" ? row.yd : "",
    shippingAddress: typeof row.shippingAddress === "string" ? row.shippingAddress : "",
    shippingPhone: typeof row.shippingPhone === "string" ? row.shippingPhone : ""
  };
}

function cloneOrderRequestRows(rows) {
  return rows.map((row) => createOrderRequestRowData(row));
}

function getOrderFabricItemKey(value) {
  return String(value ?? "").replace(/\s+/g, "").trim();
}

function isRaglanLongSleeveItem(value = selectedOrderFabricItem) {
  return getOrderFabricItemKey(value) === "레글런롱슬리브";
}

function isShortLongSleeveItem(value = selectedOrderFabricItem) {
  return getOrderFabricItemKey(value) === "반팔롱슬리브";
}

function isHoodLongSleeveItem(value = selectedOrderFabricItem) {
  return getOrderFabricItemKey(value) === "후드롱슬리브";
}

function isLongSleeveItem(value = selectedOrderFabricItem) {
  return getOrderFabricItemKey(value) === "롱슬리브";
}

function isOversizedLongSleeveItem(value = selectedOrderFabricItem) {
  return getOrderFabricItemKey(value) === "오버핏롱슬리브";
}

function isSweatshirtItem(value = selectedOrderFabricItem) {
  return getOrderFabricItemKey(value) === "맨투맨";
}

function isRingerTeeItem(value = selectedOrderFabricItem) {
  return getOrderFabricItemKey(value) === "링거티";
}

function isWomenCropteeItem(value = selectedOrderFabricItem) {
  return getOrderFabricItemKey(value) === "여자크롭티";
}

function isBoatneckLongSleeveItem(value = selectedOrderFabricItem) {
  return getOrderFabricItemKey(value) === "보트넥롱슬리브";
}

function isBoatneckShortSleeveItem(value = selectedOrderFabricItem) {
  return getOrderFabricItemKey(value) === "보트넥반팔";
}

function isOsOnlyOrderFabricItem(value = selectedOrderFabricItem) {
  return isWomenCropteeItem(value) || isBoatneckLongSleeveItem(value) || isBoatneckShortSleeveItem(value);
}

function isExtendedOrderFabricItem(value = selectedOrderFabricItem) {
  return isRaglanLongSleeveItem(value) || isShortLongSleeveItem(value) || isHoodLongSleeveItem(value);
}

function getOrderFabricRowSequence(value = selectedOrderFabricItem) {
  if (isRaglanLongSleeveItem(value)) {
    return ["body", "sleeve", "rib"];
  }

  if (isShortLongSleeveItem(value) || isHoodLongSleeveItem(value)) {
    return ["body", "rib", "sleeve"];
  }

  return ["body", "rib"];
}

function getOrderFabricSleeveLabel(value = selectedOrderFabricItem) {
  if (isHoodLongSleeveItem(value)) {
    return "소매,후드";
  }

  return "소매";
}

function getOrderFabricFormula(value = selectedOrderFabricItem) {
  if (isRaglanLongSleeveItem(value)) {
    return {
      body: { m: 0.7, l: 0.8 },
      sleeve: { m: 0.63, l: 0.7 },
      rib: { m: 0.06, l: 0.06 }
    };
  }

  if (isShortLongSleeveItem(value)) {
    return {
      body: { m: 1.05, l: 1.1 },
      sleeve: { m: 0.5, l: 0.52 },
      rib: { m: 0.05, l: 0.05 }
    };
  }

  if (isHoodLongSleeveItem(value)) {
    return {
      body: { m: 1.1, l: 1.1 },
      sleeve: { m: 1, l: 1 },
      rib: { m: 0.05, l: 0.05 }
    };
  }

  if (isLongSleeveItem(value)) {
    return {
      body: { m: 1.1, l: 1.2 },
      sleeve: { m: 1.1, l: 1.2 },
      rib: { m: 0.1, l: 0.1 }
    };
  }

  if (isOversizedLongSleeveItem(value)) {
    return {
      body: { m: 1.15, l: 1.25 },
      sleeve: { m: 1.15, l: 1.25 },
      rib: { m: 0.1, l: 0.1 }
    };
  }

  if (isSweatshirtItem(value)) {
    return {
      body: { m: 1.1, l: 1.45 },
      sleeve: { m: 1.1, l: 1.45 },
      rib: { m: 0.3, l: 0.3 }
    };
  }

  if (isRingerTeeItem(value)) {
    return {
      body: { m: 1.1, l: 1.1 },
      sleeve: { m: 1.1, l: 1.1 },
      rib: { m: 0.2, l: 0.2 }
    };
  }

  if (isWomenCropteeItem(value)) {
    return {
      body: { m: 0.65, l: 0 },
      sleeve: { m: 0.65, l: 0 },
      rib: { m: 0.05, l: 0 }
    };
  }

  if (isBoatneckLongSleeveItem(value)) {
    return {
      body: { m: 1.15, l: 0 },
      sleeve: { m: 1.15, l: 0 },
      rib: { m: 0.05, l: 0 }
    };
  }

  if (isBoatneckShortSleeveItem(value)) {
    return {
      body: { m: 0.9, l: 0 },
      sleeve: { m: 0.9, l: 0 },
      rib: { m: 0.05, l: 0 }
    };
  }

  return {
    body: { m: 0.9, l: 1.05 },
    sleeve: { m: 0.9, l: 1.05 },
    rib: { m: 0.05, l: 0.05 }
  };
}

function resetOrderFabricDraftState() {
  orderFabricMeta = {
    bodyFabric: "",
    bodyColor: "",
    sleeveFabric: "",
    sleeveColor: "",
    ribFabric: "",
    ribColor: ""
  };

  orderFabricQuantities = {
    m: "",
    l: ""
  };
}

function isOrderRequestRowEmpty(row) {
  if (!row || typeof row !== "object") {
    return true;
  }

  return !String(row.fabricName ?? "").trim()
    && !String(row.color ?? "").trim()
    && !String(row.yd ?? "").trim()
    && !String(row.shippingAddress ?? "").trim()
    && !String(row.shippingPhone ?? "").trim();
}

function isOrderRequestMaterialRowFilled(row) {
  if (!row || typeof row !== "object") {
    return false;
  }

  return Boolean(
    String(row.fabricName ?? "").trim()
    || String(row.color ?? "").trim()
    || String(row.yd ?? "").trim()
  );
}

function parseOrderRequestYd(value) {
  const normalized = String(value ?? "").replace(/,/g, "").trim();

  if (!normalized || normalized === "-") {
    return 0;
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeOrderRequestRows(rows) {
  const normalizedRows = cloneOrderRequestRows(rows);
  const mergedRows = [];

  normalizedRows.forEach((row) => {
    if (isOrderRequestRowEmpty(row)) {
      return;
    }

    const fabricName = row.fabricName.trim();
    const color = row.color.trim();
    const mergeKey = fabricName && color ? `${fabricName}::${color}` : "";

    if (!mergeKey) {
      mergedRows.push(createOrderRequestRowData(row));
      return;
    }

    const existingRow = mergedRows.find((item) => (
      item.fabricName.trim() === fabricName && item.color.trim() === color
    ));

    if (!existingRow) {
      mergedRows.push(createOrderRequestRowData(row));
      return;
    }

    existingRow.yd = formatOrderAmount(parseOrderRequestYd(existingRow.yd) + parseOrderRequestYd(row.yd));

    if (!existingRow.shippingAddress.trim() && row.shippingAddress.trim()) {
      existingRow.shippingAddress = row.shippingAddress;
    }

    if (!existingRow.shippingPhone.trim() && row.shippingPhone.trim()) {
      existingRow.shippingPhone = row.shippingPhone;
    }
  });

  const fabricOrder = [];
  const groupedRows = new Map();

  mergedRows.forEach((row) => {
    const fabricName = row.fabricName.trim();
    const groupKey = fabricName || `__ungrouped__${fabricOrder.length}`;

    if (!groupedRows.has(groupKey)) {
      groupedRows.set(groupKey, []);
      fabricOrder.push(groupKey);
    }

    groupedRows.get(groupKey).push(row);
  });

  const filledRows = fabricOrder.flatMap((groupKey) => groupedRows.get(groupKey) ?? []);
  const emptyRows = normalizedRows.filter((row) => isOrderRequestRowEmpty(row));

  return [...filledRows, ...emptyRows];
}

function buildMergedCellSpans(rows, key) {
  const spans = new Array(rows.length).fill(1);

  for (let rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
    const currentRow = rows[rowIndex];
    const currentValue = String(currentRow?.[key] ?? "").trim();

    if (!isOrderRequestMaterialRowFilled(currentRow) || !currentValue) {
      spans[rowIndex] = 1;
      continue;
    }

    let span = 1;

    while (rowIndex + span < rows.length) {
      const nextRow = rows[rowIndex + span];
      const nextValue = String(nextRow?.[key] ?? "").trim();

      if (!isOrderRequestMaterialRowFilled(nextRow) || nextValue !== currentValue) {
        break;
      }

      span += 1;
    }

    spans[rowIndex] = span;

    for (let hiddenIndex = rowIndex + 1; hiddenIndex < rowIndex + span; hiddenIndex += 1) {
      spans[hiddenIndex] = 0;
    }

    rowIndex += span - 1;
  }

  return spans;
}

function createSewingRowData() {
  return {
    vendor: "",
    item: "",
    bodyUsage: "",
    ribUsage: "",
    unitPrice: "",
    note: ""
  };
}

function createPrintingRowData() {
  return {
    vendor: "",
    design: "",
    unitPrice: ""
  };
}

function createCostingRowData() {
  return {
    design: "",
    bodyFabric: "",
    ribFabric: "",
    bodyItem: "",
    ribItem: "",
    printingDesign: "",
    sewingItem: "",
    subsidiary: "",
    total: ""
  };
}

function createMarginRowData() {
  return columns.reduce((accumulator, column) => {
    accumulator[column.key] = "";
    return accumulator;
  }, { locked: false, appliedFeeRate: "" });
}

function sanitizeOrderQuantity(value) {
  return sanitizeCurrency(value).replace(/^-/, "");
}

function parseOrderQuantity(value) {
  const cleaned = sanitizeOrderQuantity(String(value ?? ""));

  if (!cleaned) {
    return 0;
  }

  return Number(cleaned);
}

function formatOrderQuantity(value) {
  const cleaned = sanitizeOrderQuantity(String(value ?? ""));

  if (!cleaned) {
    return "";
  }

  return Number(cleaned).toLocaleString("ko-KR");
}

function formatOrderAmount(value) {
  if (!Number.isFinite(value) || value <= 0) {
    return "-";
  }

  const rounded = Math.ceil(value * 10) / 10;
  return rounded.toLocaleString("ko-KR", {
    minimumFractionDigits: Number.isInteger(rounded) ? 0 : 1,
    maximumFractionDigits: 1
  });
}

function formatOrderRequestDate() {
  const formatter = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short"
  });
  const parts = formatter.formatToParts(new Date());
  const map = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  const year = map.year ?? "";
  const month = map.month ?? "";
  const day = map.day ?? "";
  const weekday = (map.weekday ?? "").replace(".", "");
  return `${year}-${month}-${day} (${weekday})`;
}

function isMarginRowEmpty(row) {
  if (!row || typeof row !== "object") {
    return true;
  }

  return columns.every((column) => {
    const value = row[column.key];
    return typeof value !== "string" || value.trim() === "";
  });
}

function getMarginRowCount() {
  return rowData.length;
}

function applyKoreanInputHints(input) {
  input.setAttribute("lang", "ko-KR");
  input.setAttribute("autocapitalize", "off");
  input.setAttribute("autocomplete", "off");
  input.setAttribute("spellcheck", "false");
}

function ensureAutosizeMeasureNode() {
  if (autosizeMeasureNode instanceof HTMLSpanElement) {
    return autosizeMeasureNode;
  }

  autosizeMeasureNode = document.createElement("span");
  autosizeMeasureNode.style.position = "absolute";
  autosizeMeasureNode.style.left = "-9999px";
  autosizeMeasureNode.style.top = "-9999px";
  autosizeMeasureNode.style.visibility = "hidden";
  autosizeMeasureNode.style.pointerEvents = "none";
  autosizeMeasureNode.style.whiteSpace = "pre";
  document.body.appendChild(autosizeMeasureNode);

  return autosizeMeasureNode;
}

function measureAutosizeText(text, sourceElement) {
  const measureNode = ensureAutosizeMeasureNode();
  const styles = window.getComputedStyle(sourceElement);

  measureNode.style.font = styles.font;
  measureNode.style.fontSize = styles.fontSize;
  measureNode.style.fontWeight = styles.fontWeight;
  measureNode.style.letterSpacing = styles.letterSpacing;
  measureNode.style.textTransform = styles.textTransform;
  measureNode.textContent = text || " ";

  return Math.ceil(measureNode.getBoundingClientRect().width);
}

function autosizeField(field) {
  if (!(field instanceof HTMLInputElement) && !(field instanceof HTMLSelectElement)) {
    return;
  }

  const text = field instanceof HTMLSelectElement
    ? field.options[field.selectedIndex]?.text ?? ""
    : field.value;
  const baseWidth = field instanceof HTMLSelectElement ? 150 : 120;
  const extraWidth = field instanceof HTMLSelectElement ? 52 : 30;
  const measuredWidth = measureAutosizeText(text, field) + extraWidth;

  field.style.width = `${Math.max(baseWidth, measuredWidth)}px`;
}

function autosizeDisplay(display) {
  if (!(display instanceof HTMLElement)) {
    return;
  }

  const measuredWidth = measureAutosizeText(display.textContent ?? "", display) + 18;
  display.style.minWidth = `${Math.max(96, measuredWidth)}px`;
}

function getFabricRowsByTable(tableKey) {
  return tableKey === "rib" ? ribRows : fabricRows;
}

function getFabricTableBodyElement(tableKey) {
  return tableKey === "rib" ? ribTableBody : fabricTableBody;
}

function getFabricNavigationScope(tableKey) {
  return `calculator-fabric-${tableKey}`;
}

function sanitizeFabricDecimal(value) {
  const cleaned = value.replace(/[^0-9.]/g, "");
  const [integer = "", ...decimals] = cleaned.split(".");

  if (!integer && !decimals.length) {
    return "";
  }

  if (!decimals.length) {
    return integer;
  }

  return `${integer}.${decimals.join("")}`;
}

function parseFabricDecimal(value) {
  const cleaned = sanitizeFabricDecimal(String(value ?? ""));

  if (!cleaned) {
    return 0;
  }

  return Number(cleaned);
}

function formatFabricDecimalCeil(value) {
  return Math.ceil(value).toLocaleString("ko-KR");
}

function calculateFabricYdUnitPrice(row) {

  if (!row) {
    return "";
  }

  const yd = parseFabricDecimal(row.yd);
  const kgPerYd = parseFabricDecimal(row.kgPerYd);
  const unitPrice = parseFabricDecimal(row.unitPrice);

  if (!unitPrice) {
    return "";
  }

  if (yd) {
    return formatFabricDecimalCeil(unitPrice);
  }

  if (!kgPerYd) {
    return "";
  }

  return formatFabricDecimalCeil(unitPrice / kgPerYd);
}

function syncFabricComputedRow(tableKey, rowIndex) {
  const rows = getFabricRowsByTable(tableKey);

  if (!rows[rowIndex]) {
    return;
  }

  rows[rowIndex].ydUnitPrice = calculateFabricYdUnitPrice(rows[rowIndex]);
}

function getUniqueOptionValues(rows, key) {
  const seen = new Set();
  const values = [];

  rows.forEach((row) => {
    const value = typeof row?.[key] === "string" ? row[key].trim() : "";

    if (!value || seen.has(value)) {
      return;
    }

    seen.add(value);
    values.push(value);
  });

  return values;
}

function getCostingFabricOptions(tableKey) {
  return getUniqueOptionValues(getFabricRowsByTable(tableKey), "fabric");
}

function getCostingSewingItemOptions() {
  return getUniqueOptionValues(sewingRows, "item");
}

function getCostingPrintingOptions() {
  return getUniqueOptionValues(printingRows, "design");
}

function findFabricRowByName(tableKey, fabricName) {
  const name = typeof fabricName === "string" ? fabricName.trim() : "";

  if (!name) {
    return null;
  }

  return getFabricRowsByTable(tableKey).find((row) => row.fabric.trim() === name) ?? null;
}

function findSewingRowByItemName(itemName) {
  const name = typeof itemName === "string" ? itemName.trim() : "";

  if (!name) {
    return null;
  }

  return sewingRows.find((row) => row.item.trim() === name) ?? null;
}

function findPrintingRowByDesignName(designName) {
  const name = typeof designName === "string" ? designName.trim() : "";

  if (!name) {
    return null;
  }

  return printingRows.find((row) => row.design.trim() === name) ?? null;
}

function formatCostingComputedValue(value) {
  if (!Number.isFinite(value) || value <= 0) {
    return "";
  }

  return Math.ceil(value).toLocaleString("ko-KR");
}

function calculateCostingUsageAmount(row, usageType) {
  if (!row) {
    return "";
  }

  const isBody = usageType === "body";
  const sewingRow = findSewingRowByItemName(isBody ? row.bodyItem : row.ribItem);
  const fabricRow = findFabricRowByName(isBody ? "body" : "rib", isBody ? row.bodyFabric : row.ribFabric);

  if (!sewingRow || !fabricRow) {
    return "";
  }

  const usage = parseFabricDecimal(isBody ? sewingRow.bodyUsage : sewingRow.ribUsage);
  const ydUnitPrice = parseFabricDecimal(fabricRow.ydUnitPrice);

  if (!usage || !ydUnitPrice) {
    return "";
  }

  return formatCostingComputedValue(usage * ydUnitPrice);
}

function calculateCostingPrintingAmount(row) {
  const printingRow = findPrintingRowByDesignName(row?.printingDesign);

  if (!printingRow) {
    return "";
  }

  return formatCostingComputedValue(parseFabricDecimal(printingRow.unitPrice));
}

function calculateCostingSewingAmount(row) {
  const sewingRow = findSewingRowByItemName(row?.sewingItem);

  if (!sewingRow) {
    return "";
  }

  return formatCostingComputedValue(parseFabricDecimal(sewingRow.unitPrice));
}

function calculateCostingTotal(row) {
  if (!row) {
    return "";
  }

  const sum =
    parseFabricDecimal(calculateCostingUsageAmount(row, "body")) +
    parseFabricDecimal(calculateCostingUsageAmount(row, "rib")) +
    parseFabricDecimal(calculateCostingPrintingAmount(row)) +
    parseFabricDecimal(calculateCostingSewingAmount(row)) +
    parseFabricDecimal(row.subsidiary);

  return formatCostingComputedValue(sum);
}

function getPlatformName(index) {
  const value = feeBoardPlatformInputs[index]?.value.trim();

  if (value) {
    return value;
  }

  return `플랫폼 ${index + 1}`;
}

function getSelectedPlatformName() {
  return getPlatformName(selectedPlatformIndex);
}

function getFeeBoardState() {
  return Array.from(feeBoardRows, (row) => {
    const inputs = row.querySelectorAll(".fee-board__input");

    return {
      platform: inputs[0]?.value ?? "",
      feeRate: inputs[1]?.value ?? ""
    };
  });
}

function saveState() {
  const state = {
    currentAppPage,
    currentCalculatorTab,
    currentFabricSubtab,
    currentOrderTab,
    selectedOrderFabricItem,
    orderFabricMeta,
    orderRequestVendor,
    orderCompanyInfo,
    orderRequestRows,
    orderRequestHistory,
    savedOrderSheetSnapshots,
    currentOrderSheetSnapshotId,
    orderFabricQuantities,
    rowData: rowData.filter((row) => !isMarginRowEmpty(row)),
    fabricRows,
    ribRows,
    sewingRows,
    printingRows,
    costingRows,
    savedMarginSnapshots,
    feeBoard: getFeeBoardState(),
    selectedPlatformIndex,
    selectedDiscountRate,
    selectedIncomeTaxRate,
    columnVisibility
  };

  localStorage.setItem(storageKey, JSON.stringify(state));
}

function loadState() {
  try {
    const rawState = localStorage.getItem(storageKey);

    if (!rawState) {
      return;
    }

    const savedState = JSON.parse(rawState);

    if (Array.isArray(savedState?.rowData)) {
      rowData = savedState.rowData
        .filter((savedRow) => savedRow && typeof savedRow === "object")
        .map((savedRow) => {
          const nextRow = createMarginRowData();

          columns.forEach((column) => {
            nextRow[column.key] = typeof savedRow[column.key] === "string"
              ? savedRow[column.key]
              : "";
          });

          nextRow.locked = Boolean(savedRow.locked);
          nextRow.appliedFeeRate = typeof savedRow.appliedFeeRate === "string"
            ? savedRow.appliedFeeRate
            : "";

          return nextRow;
        })
        .filter((row) => !isMarginRowEmpty(row));
    }

    if (Array.isArray(savedState?.feeBoard)) {
      savedState.feeBoard.forEach((savedRow, rowIndex) => {
        const platformInput = feeBoardPlatformInputs[rowIndex];
        const percentInput = feeBoardPercentInputs[rowIndex];

        if (platformInput && typeof savedRow?.platform === "string") {
          platformInput.value = savedRow.platform;
        }

        if (percentInput && typeof savedRow?.feeRate === "string") {
          percentInput.value = savedRow.feeRate;
          updateNegativeState(percentInput);
        }
      });
    }

    if (
      Number.isInteger(savedState?.currentAppPage) &&
      savedState.currentAppPage >= 1 &&
      savedState.currentAppPage <= totalAppPages
    ) {
      currentAppPage = savedState.currentAppPage;
    }

    if (typeof savedState?.currentCalculatorTab === "string") {
      const availableTabs = Array.from(calculatorTabButtons, (button) => button.dataset.calculatorTab);

      if (availableTabs.includes(savedState.currentCalculatorTab)) {
        currentCalculatorTab = savedState.currentCalculatorTab;
      }
    }

    if (typeof savedState?.currentFabricSubtab === "string") {
      const availableFabricTabs = Array.from(fabricSubtabButtons, (button) => button.dataset.fabricSubtab);

      if (availableFabricTabs.includes(savedState.currentFabricSubtab)) {
        currentFabricSubtab = savedState.currentFabricSubtab;
      }
    }

    if (typeof savedState?.currentOrderTab === "string") {
      const availableOrderTabs = Array.from(orderTabButtons, (button) => button.dataset.orderTab);

      if (availableOrderTabs.includes(savedState.currentOrderTab)) {
        currentOrderTab = savedState.currentOrderTab;
      }
    }

    if (typeof savedState?.selectedOrderFabricItem === "string" && savedState.selectedOrderFabricItem.trim()) {
      selectedOrderFabricItem = savedState.selectedOrderFabricItem;
    }

    if (savedState?.orderFabricMeta && typeof savedState.orderFabricMeta === "object") {
      orderFabricMeta = {
        bodyFabric: typeof savedState.orderFabricMeta.bodyFabric === "string"
          ? savedState.orderFabricMeta.bodyFabric
          : typeof savedState.orderFabricMeta.fabric === "string"
            ? savedState.orderFabricMeta.fabric
            : "",
        bodyColor: typeof savedState.orderFabricMeta.bodyColor === "string"
          ? savedState.orderFabricMeta.bodyColor
          : typeof savedState.orderFabricMeta.color === "string"
            ? savedState.orderFabricMeta.color
            : "",
        sleeveFabric: typeof savedState.orderFabricMeta.sleeveFabric === "string" ? savedState.orderFabricMeta.sleeveFabric : "",
        sleeveColor: typeof savedState.orderFabricMeta.sleeveColor === "string" ? savedState.orderFabricMeta.sleeveColor : "",
        ribFabric: typeof savedState.orderFabricMeta.ribFabric === "string" ? savedState.orderFabricMeta.ribFabric : "",
        ribColor: typeof savedState.orderFabricMeta.ribColor === "string" ? savedState.orderFabricMeta.ribColor : ""
      };
    }

    if (typeof savedState?.orderRequestVendor === "string") {
      orderRequestVendor = savedState.orderRequestVendor;
    }

    if (savedState?.orderCompanyInfo && typeof savedState.orderCompanyInfo === "object") {
      orderCompanyInfo = {
        name: typeof savedState.orderCompanyInfo.name === "string" ? savedState.orderCompanyInfo.name : orderCompanyInfo.name,
        businessNumber: typeof savedState.orderCompanyInfo.businessNumber === "string" ? savedState.orderCompanyInfo.businessNumber : orderCompanyInfo.businessNumber,
        ceo: typeof savedState.orderCompanyInfo.ceo === "string" ? savedState.orderCompanyInfo.ceo : orderCompanyInfo.ceo,
        address: typeof savedState.orderCompanyInfo.address === "string" ? savedState.orderCompanyInfo.address : orderCompanyInfo.address,
        manager: typeof savedState.orderCompanyInfo.manager === "string" ? savedState.orderCompanyInfo.manager : orderCompanyInfo.manager,
        managerPhone: typeof savedState.orderCompanyInfo.managerPhone === "string" ? savedState.orderCompanyInfo.managerPhone : orderCompanyInfo.managerPhone,
        taxEmail: typeof savedState.orderCompanyInfo.taxEmail === "string" ? savedState.orderCompanyInfo.taxEmail : orderCompanyInfo.taxEmail,
        businessType: typeof savedState.orderCompanyInfo.businessType === "string" ? savedState.orderCompanyInfo.businessType : orderCompanyInfo.businessType
      };
    }

    if (Array.isArray(savedState?.orderRequestRows)) {
      orderRequestRows = normalizeOrderRequestRows(
        savedState.orderRequestRows.map((row) => createOrderRequestRowData(row))
      );
    }

    if (Array.isArray(savedState?.orderRequestHistory)) {
      orderRequestHistory = savedState.orderRequestHistory.map((snapshot) => (
        Array.isArray(snapshot) ? cloneOrderRequestRows(snapshot) : []
      ));
    }

    if (Array.isArray(savedState?.savedOrderSheetSnapshots)) {
      savedOrderSheetSnapshots = savedState.savedOrderSheetSnapshots
        .filter((snapshot) => snapshot && typeof snapshot === "object")
        .map((snapshot, snapshotIndex) => ({
          id: typeof snapshot.id === "string" ? snapshot.id : `order-sheet-snapshot-${snapshotIndex + 1}`,
          name: typeof snapshot.name === "string" && snapshot.name.trim() ? snapshot.name : `발주${snapshotIndex + 1}`,
          createdAt: typeof snapshot.createdAt === "string" ? snapshot.createdAt : "",
          imageDataUrl: typeof snapshot.imageDataUrl === "string" ? snapshot.imageDataUrl : ""
        }))
        .filter((snapshot) => snapshot.imageDataUrl);
    }

    if (typeof savedState?.currentOrderSheetSnapshotId === "string") {
      currentOrderSheetSnapshotId = savedState.currentOrderSheetSnapshotId;
    }

    if (savedState?.orderFabricQuantities && typeof savedState.orderFabricQuantities === "object") {
      orderFabricQuantities = {
        m: typeof savedState.orderFabricQuantities.m === "string" ? savedState.orderFabricQuantities.m : "",
        l: typeof savedState.orderFabricQuantities.l === "string" ? savedState.orderFabricQuantities.l : ""
      };
    }

    if (Array.isArray(savedState?.fabricRows)) {
      fabricRows = savedState.fabricRows.map((row) => ({
        vendor: typeof row?.vendor === "string" ? row.vendor : "",
        fabric: typeof row?.fabric === "string" ? row.fabric : "",
        kgPerYd: typeof row?.kgPerYd === "string" ? row.kgPerYd : "",
        yd: typeof row?.yd === "string" ? row.yd : "",
        unitPrice: typeof row?.unitPrice === "string" ? row.unitPrice : "",
        ydUnitPrice: typeof row?.ydUnitPrice === "string" ? row.ydUnitPrice : ""
      }));
    }

    if (Array.isArray(savedState?.ribRows)) {
      ribRows = savedState.ribRows.map((row) => ({
        vendor: typeof row?.vendor === "string" ? row.vendor : "",
        fabric: typeof row?.fabric === "string" ? row.fabric : "",
        kgPerYd: typeof row?.kgPerYd === "string" ? row.kgPerYd : "",
        yd: typeof row?.yd === "string" ? row.yd : "",
        unitPrice: typeof row?.unitPrice === "string" ? row.unitPrice : "",
        ydUnitPrice: typeof row?.ydUnitPrice === "string" ? row.ydUnitPrice : ""
      }));
    }

    if (Array.isArray(savedState?.sewingRows)) {
      sewingRows = savedState.sewingRows.map((row) => ({
        vendor: typeof row?.vendor === "string" ? row.vendor : "",
        item: typeof row?.item === "string" ? row.item : "",
        bodyUsage: typeof row?.bodyUsage === "string" ? row.bodyUsage : "",
        ribUsage: typeof row?.ribUsage === "string" ? row.ribUsage : "",
        unitPrice: typeof row?.unitPrice === "string" ? row.unitPrice : "",
        note: typeof row?.note === "string" ? row.note : ""
      }));
    }

    if (Array.isArray(savedState?.printingRows)) {
      printingRows = savedState.printingRows.map((row) => ({
        vendor: typeof row?.vendor === "string" ? row.vendor : "",
        design: typeof row?.design === "string" ? row.design : "",
        unitPrice: typeof row?.unitPrice === "string" ? row.unitPrice : ""
      }));
    }

    if (Array.isArray(savedState?.costingRows)) {
      costingRows = savedState.costingRows.map((row) => ({
        design: typeof row?.design === "string" ? row.design : "",
        bodyFabric: typeof row?.bodyFabric === "string"
          ? row.bodyFabric
          : (typeof row?.fabric === "string" ? row.fabric : ""),
        ribFabric: typeof row?.ribFabric === "string" ? row.ribFabric : "",
        bodyItem: typeof row?.bodyItem === "string" ? row.bodyItem : "",
        ribItem: typeof row?.ribItem === "string" ? row.ribItem : "",
        printingDesign: typeof row?.printingDesign === "string"
          ? row.printingDesign
          : (typeof row?.printing === "string" ? row.printing : ""),
        sewingItem: typeof row?.sewingItem === "string"
          ? row.sewingItem
          : (typeof row?.sewing === "string" ? row.sewing : ""),
        subsidiary: typeof row?.subsidiary === "string" ? row.subsidiary : "",
        total: typeof row?.total === "string" ? row.total : ""
      }));
    }

    if (Array.isArray(savedState?.savedMarginSnapshots)) {
      savedMarginSnapshots = savedState.savedMarginSnapshots
        .filter((snapshot) => snapshot && typeof snapshot === "object")
        .map((snapshot, snapshotIndex) => ({
          id: typeof snapshot.id === "string" ? snapshot.id : `snapshot-${snapshotIndex + 1}`,
          name: typeof snapshot.name === "string" && snapshot.name.trim()
            ? snapshot.name
            : `저장본 ${snapshotIndex + 1}`,
          createdAt: typeof snapshot.createdAt === "string" ? snapshot.createdAt : "",
          columnVisibility: snapshot.columnVisibility && typeof snapshot.columnVisibility === "object"
            ? { ...columnVisibility, ...snapshot.columnVisibility }
            : { ...columnVisibility },
          rows: Array.isArray(snapshot.rows)
            ? snapshot.rows
              .filter((row) => row && typeof row === "object")
              .map((row) => {
                const nextRow = {};

                columns.forEach((column) => {
                  nextRow[column.key] = typeof row[column.key] === "string" ? row[column.key] : "";
                });

                return nextRow;
              })
            : []
        }));

      if (savedMarginSnapshots.length) {
        currentSnapshotId = savedMarginSnapshots[0].id;
      }
    }

    if (
      Number.isInteger(savedState?.selectedPlatformIndex) &&
      savedState.selectedPlatformIndex >= 0 &&
      savedState.selectedPlatformIndex < feeBoardPlatformInputs.length
    ) {
      selectedPlatformIndex = savedState.selectedPlatformIndex;
    }

    if (
      Number.isInteger(savedState?.selectedDiscountRate) &&
      discountRates.includes(savedState.selectedDiscountRate)
    ) {
      selectedDiscountRate = savedState.selectedDiscountRate;
    }

    if (
      Number.isInteger(savedState?.selectedIncomeTaxRate) &&
      incomeTaxRates.includes(savedState.selectedIncomeTaxRate)
    ) {
      selectedIncomeTaxRate = savedState.selectedIncomeTaxRate;
    }

    if (savedState?.columnVisibility && typeof savedState.columnVisibility === "object") {
      hideableColumns.forEach((columnKey) => {
        if (typeof savedState.columnVisibility[columnKey] === "boolean") {
          columnVisibility[columnKey] = savedState.columnVisibility[columnKey];
        }
      });
    }
  } catch (error) {
    console.error("저장된 데이터를 불러오지 못했습니다.", error);
  }
}

function createMarginSnapshotName() {
  return `저장${savedMarginSnapshots.length + 1}`;
}

function createMarginSnapshotRows() {
  return rowData
    .filter((row) => !isMarginRowEmpty(row))
    .map((row) => {
      const snapshotRow = {};

      columns.forEach((column) => {
        snapshotRow[column.key] = typeof row[column.key] === "string" ? row[column.key] : "";
      });

      return snapshotRow;
    });
}

function createMarginSnapshot() {
  const rows = createMarginSnapshotRows();

  if (!rows.length) {
    return null;
  }

  return {
    id: `snapshot-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: createMarginSnapshotName(),
    createdAt: new Intl.DateTimeFormat("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date()),
    columnVisibility: { ...columnVisibility },
    rows
  };
}

function getCurrentSnapshot() {
  return savedMarginSnapshots.find((snapshot) => snapshot.id === currentSnapshotId)
    ?? savedMarginSnapshots[0]
    ?? null;
}

function getSnapshotVisibleColumns(snapshot) {
  return columns.filter((column) => snapshot?.columnVisibility?.[column.key] !== false);
}

function renderSavedSheetsLaunchButton() {
  return;
}

function renderSnapshotPreview() {
  if (!snapshotPreview) {
    return;
  }

  snapshotPreview.innerHTML = "";

  const snapshot = getCurrentSnapshot();

  if (!snapshot) {
    const emptyState = document.createElement("div");
    emptyState.className = "snapshot-empty";
    emptyState.textContent = savedMarginSnapshots.length
      ? "저장 박스를 클릭하면 아래에 표가 펼쳐집니다."
      : "아직 저장된 표가 없습니다.";
    snapshotPreview.appendChild(emptyState);
    return;
  }

  const card = document.createElement("div");
  const header = document.createElement("div");
  const titleInput = document.createElement("input");
  const meta = document.createElement("p");
  const tableWrap = document.createElement("div");
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");
  const headRow = document.createElement("tr");
  const visibleColumns = getSnapshotVisibleColumns(snapshot);

  card.className = "snapshot-card";
  header.className = "snapshot-card__header";
  titleInput.className = "snapshot-card__title-input";
  titleInput.type = "text";
  titleInput.value = snapshot.name || "저장본";
  titleInput.setAttribute("aria-label", "저장본 이름");
  titleInput.placeholder = "저장 이름 입력";
  titleInput.title = "여기서 저장 이름을 바꿀 수 있습니다.";
  meta.className = "snapshot-card__meta";
  tableWrap.className = "snapshot-card__table-wrap";
  table.className = "snapshot-card__table";

  meta.textContent = snapshot.createdAt || "";

  titleInput.addEventListener("input", () => {
    snapshot.name = titleInput.value;
    renderSnapshotList();
    saveState();
  });

  titleInput.addEventListener("blur", () => {
    if (snapshot.name.trim()) {
      return;
    }

    snapshot.name = "저장본";
    titleInput.value = snapshot.name;
    renderSnapshotList();
    saveState();
  });

  visibleColumns.forEach((column) => {
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = column.label;
    headRow.appendChild(th);
  });

  thead.appendChild(headRow);

  snapshot.rows.forEach((row) => {
    const tr = document.createElement("tr");

    visibleColumns.forEach((column) => {
      const td = document.createElement("td");
      td.textContent = row[column.key] ?? "";
      td.classList.toggle(
        "snapshot-card__cell--profit",
        column.key === "grossMargin" || column.key === "operatingProfit"
      );
      td.classList.toggle(
        "is-negative",
        typeof row[column.key] === "string" && row[column.key].trim().startsWith("-")
      );
      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });

  if (!snapshot.rows.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = Math.max(visibleColumns.length, 1);
    td.className = "snapshot-card__empty-cell";
    td.textContent = "저장된 행이 없습니다.";
    tr.appendChild(td);
    tbody.appendChild(tr);
  }

  table.append(thead, tbody);
  tableWrap.appendChild(table);
  header.append(titleInput, meta);
  card.append(header, tableWrap);
  snapshotPreview.appendChild(card);
}

function renderSnapshotList() {
  if (!snapshotList) {
    return;
  }

  snapshotList.innerHTML = "";

  if (!savedMarginSnapshots.length) {
    const emptyState = document.createElement("div");
    emptyState.className = "snapshot-empty";
    emptyState.textContent = "저장된 내용이 아직 없습니다.";
    snapshotList.appendChild(emptyState);
    return;
  }

  const fragment = document.createDocumentFragment();

  savedMarginSnapshots.forEach((snapshot, index) => {
    const item = document.createElement("div");
    const button = document.createElement("button");
    const deleteButton = document.createElement("button");

    item.className = "snapshot-box-item";
    button.type = "button";
    button.className = `snapshot-box${snapshot.id === currentSnapshotId ? " is-active" : ""}`;
    button.textContent = snapshot.name?.trim() || `저장${index + 1}`;
    button.setAttribute("aria-pressed", snapshot.id === currentSnapshotId ? "true" : "false");
    deleteButton.type = "button";
    deleteButton.className = "snapshot-box__delete";
    deleteButton.textContent = "X";
    deleteButton.setAttribute("aria-label", `${snapshot.name?.trim() || `저장${index + 1}`} 삭제`);

    button.addEventListener("click", () => {
      currentSnapshotId = currentSnapshotId === snapshot.id ? null : snapshot.id;
      renderSnapshotList();
      renderSnapshotPreview();
    });

    deleteButton.addEventListener("click", () => {
      savedMarginSnapshots = savedMarginSnapshots.filter((savedSnapshot) => savedSnapshot.id !== snapshot.id);

      if (currentSnapshotId === snapshot.id) {
        currentSnapshotId = savedMarginSnapshots[0]?.id ?? null;
      }

      renderSnapshotList();
      renderSnapshotPreview();
      saveState();
    });

    item.append(button, deleteButton);
    fragment.appendChild(item);
  });

  snapshotList.appendChild(fragment);
}

function renderSnapshotModal() {
  renderSnapshotList();
  renderSnapshotPreview();
}

function createOrderSheetSnapshotName() {
  return `발주${savedOrderSheetSnapshots.length + 1}`;
}

function getCurrentOrderSheetSnapshot() {
  if (!currentOrderSheetSnapshotId) {
    return null;
  }

  return savedOrderSheetSnapshots.find((snapshot) => snapshot.id === currentOrderSheetSnapshotId)
    ?? null;
}

function getSnapshotTimestamp() {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date());
}

function getOrderSheetExportFilename() {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, "0");
  return `발주서-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}.jpg`;
}

function normalizeCanvasText(value) {
  return String(value ?? "")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n[ \t]+/g, "\n")
    .trim();
}

function drawWrappedCanvasText(context, text, x, y, maxWidth, options = {}) {
  const {
    fontSize = 16,
    fontWeight = 600,
    fontFamily = "\"Noto Sans KR\", \"Malgun Gothic\", sans-serif",
    color = "#111111",
    align = "center",
    lineHeight = fontSize * 1.35
  } = options;
  const value = normalizeCanvasText(text);
  const paragraphs = value ? value.split("\n") : [""];
  const lines = [];

  context.save();
  context.fillStyle = color;
  context.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
  context.textAlign = align;
  context.textBaseline = "middle";

  paragraphs.forEach((paragraph) => {
    if (!maxWidth || !paragraph) {
      lines.push(paragraph);
      return;
    }

    let currentLine = "";

    Array.from(paragraph).forEach((character) => {
      const nextLine = currentLine + character;

      if (currentLine && context.measureText(nextLine).width > maxWidth) {
        lines.push(currentLine);
        currentLine = character;
      } else {
        currentLine = nextLine;
      }
    });

    lines.push(currentLine);
  });

  const totalHeight = lineHeight * Math.max(lines.length - 1, 0);
  let currentY = y - (totalHeight / 2);

  lines.forEach((line) => {
    context.fillText(line, x, currentY);
    currentY += lineHeight;
  });

  context.restore();
}

function drawRectBorder(context, rect, color = "#111111") {
  context.save();
  context.strokeStyle = color;
  context.lineWidth = 1;
  context.strokeRect(rect.x, rect.y, rect.width, rect.height);
  context.restore();
}

function fillRectColor(context, rect, color) {
  if (!color || color === "rgba(0, 0, 0, 0)" || color === "transparent") {
    return;
  }

  context.save();
  context.fillStyle = color;
  context.fillRect(rect.x, rect.y, rect.width, rect.height);
  context.restore();
}

async function captureElementAsJpegDataUrl(element) {
  if (!(element instanceof HTMLElement)) {
    throw new Error("캡처할 요소를 찾지 못했습니다.");
  }

  await document.fonts?.ready;

  const paperRect = element.getBoundingClientRect();
  const width = Math.max(Math.ceil(paperRect.width), 1);
  const height = Math.max(Math.ceil(paperRect.height), 1);
  const scale = 2;
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("이미지 캔버스를 만들지 못했습니다.");
  }

  context.scale(scale, scale);
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);

  const toLocalRect = (rect) => ({
    x: rect.left - paperRect.left,
    y: rect.top - paperRect.top,
    width: rect.width,
    height: rect.height
  });

  const drawElementText = (elementNode, options = {}) => {
    if (!(elementNode instanceof HTMLElement)) {
      return;
    }

    const rect = toLocalRect(elementNode.getBoundingClientRect());
    const style = window.getComputedStyle(elementNode);
    const fontSize = Number.parseFloat(style.fontSize) || options.fontSize || 16;
    const fontWeight = Number.parseInt(style.fontWeight, 10) || options.fontWeight || 600;
    const lineHeight = Number.parseFloat(style.lineHeight) || (fontSize * 1.35);
    const align = options.align || style.textAlign || "center";
    const paddingX = options.paddingX ?? 10;
    const offsetX = options.offsetX ?? 0;
    const text = options.text ?? (
      elementNode instanceof HTMLInputElement || elementNode instanceof HTMLTextAreaElement
        ? elementNode.value
        : elementNode.innerText
    );

    if (!normalizeCanvasText(text)) {
      return;
    }

    const centerX = align === "left"
      ? rect.x + paddingX + offsetX
      : align === "right"
        ? rect.x + rect.width - paddingX + offsetX
        : rect.x + (rect.width / 2) + offsetX;

    drawWrappedCanvasText(context, text, centerX, rect.y + (rect.height / 2), Math.max(rect.width - (paddingX * 2), 1), {
      fontSize,
      fontWeight,
      align,
      lineHeight,
      color: style.color || "#111111"
    });
  };

  const title = element.querySelector(".order-request-sheet__header h2");
  const recipientLine = element.querySelector(".order-request-sheet__recipient-line");
  const recipientInput = element.querySelector("#order-request-vendor");
  const recipientSuffix = recipientLine?.querySelector("span");
  const requestDate = element.querySelector(".order-request-sheet__date");
  const companyTable = element.querySelector(".order-request-sheet__company");
  const requestTable = element.querySelector(".order-request-sheet__table");
  const titleOffsetX = -16;

  drawElementText(title, {
    text: normalizeCanvasText(title?.innerText ?? ""),
    fontSize: 34,
    fontWeight: 800,
    align: "center",
    offsetX: titleOffsetX
  });

  if (recipientLine instanceof HTMLElement) {
    const lineRect = toLocalRect(recipientLine.getBoundingClientRect());
    context.save();
    context.strokeStyle = "#111111";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(lineRect.x, lineRect.y + lineRect.height);
    context.lineTo(lineRect.x + lineRect.width, lineRect.y + lineRect.height);
    context.stroke();
    context.restore();
  }

  drawElementText(recipientInput, { align: "left", paddingX: 0 });
  drawElementText(recipientSuffix, { align: "left", paddingX: 0 });
  drawElementText(requestDate, { align: "left", paddingX: 0, fontSize: 18, fontWeight: 700 });

  [companyTable, requestTable].forEach((table) => {
    if (!(table instanceof HTMLTableElement)) {
      return;
    }

    table.querySelectorAll("th, td").forEach((cell) => {
      if (!(cell instanceof HTMLElement)) {
        return;
      }

      const cellRect = toLocalRect(cell.getBoundingClientRect());
      const cellStyle = window.getComputedStyle(cell);
      fillRectColor(context, cellRect, cellStyle.backgroundColor);
      drawRectBorder(context, cellRect, cellStyle.borderTopColor || "#111111");

      const control = cell.querySelector("input, textarea, select");
      if (control instanceof HTMLElement) {
        drawElementText(control, {
          text: control instanceof HTMLSelectElement
            ? control.options[control.selectedIndex]?.text ?? ""
            : control.value,
          align: window.getComputedStyle(control).textAlign || cellStyle.textAlign || "center"
        });
        return;
      }

      drawElementText(cell, {
        text: cell.innerText,
        align: cellStyle.textAlign || "center"
      });
    });
  });

  return canvas.toDataURL("image/jpeg", 0.9);
}

function dataUrlToBlob(dataUrl) {
  const [header, data] = dataUrl.split(",");
  const mimeMatch = header.match(/data:(.*?);base64/);
  const mimeType = mimeMatch?.[1] ?? "image/jpeg";
  const binary = atob(data);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return new Blob([bytes], { type: mimeType });
}

function downloadBlob(blob, filename) {
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(objectUrl);
}

async function exportOrderSheetImage(imageDataUrl) {
  const filename = getOrderSheetExportFilename();
  const blob = dataUrlToBlob(imageDataUrl);

  if (window.showSaveFilePicker) {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: filename,
        types: [
          {
            description: "JPG 이미지",
            accept: { "image/jpeg": [".jpg", ".jpeg"] }
          }
        ]
      });
      const writable = await handle.createWritable();
      await writable.write(blob);
      await writable.close();
      return;
    } catch (error) {
      if (error?.name === "AbortError") {
        return;
      }
    }
  }

  downloadBlob(blob, filename);
}

function renderOrderSheetSnapshotPreview() {
  if (!(orderSheetSnapshotPreview instanceof HTMLElement)) {
    return;
  }

  orderSheetSnapshotPreview.innerHTML = "";

  const snapshot = getCurrentOrderSheetSnapshot();

  if (!snapshot) {
    const emptyState = document.createElement("div");
    emptyState.className = "snapshot-empty";
    emptyState.textContent = savedOrderSheetSnapshots.length
      ? "저장 박스를 클릭하면 아래에 발주서 이미지가 펼쳐집니다."
      : "아직 저장된 발주서가 없습니다.";
    orderSheetSnapshotPreview.appendChild(emptyState);
    return;
  }

  const card = document.createElement("div");
  const header = document.createElement("div");
  const titleInput = document.createElement("input");
  const meta = document.createElement("p");
  const actions = document.createElement("div");
  const exportButton = document.createElement("button");
  const imageWrap = document.createElement("div");
  const image = document.createElement("img");

  card.className = "order-sheet-snapshot-card";
  header.className = "order-sheet-snapshot-card__header";
  titleInput.className = "order-sheet-snapshot-card__title-input";
  titleInput.type = "text";
  titleInput.value = snapshot.name || "발주";
  titleInput.setAttribute("aria-label", "발주서 저장본 이름");
  meta.className = "order-sheet-snapshot-card__meta";
  meta.textContent = snapshot.createdAt || "";
  actions.className = "order-sheet-snapshot-card__actions";
  exportButton.type = "button";
  exportButton.className = "snapshot-save-button order-sheet-snapshot-card__export";
  exportButton.textContent = "출력";
  imageWrap.className = "order-sheet-snapshot-card__image-wrap";
  image.className = "order-sheet-snapshot-card__image";
  image.src = snapshot.imageDataUrl;
  image.alt = snapshot.name || "발주서 저장본";

  titleInput.addEventListener("input", () => {
    snapshot.name = titleInput.value;
    renderOrderSheetSnapshotList();
    saveState();
  });

  titleInput.addEventListener("blur", () => {
    if (snapshot.name.trim()) {
      return;
    }

    snapshot.name = "발주";
    titleInput.value = snapshot.name;
    renderOrderSheetSnapshotList();
    saveState();
  });

  exportButton.addEventListener("click", async () => {
    exportButton.disabled = true;

    try {
      await exportOrderSheetImage(snapshot.imageDataUrl);
    } catch (error) {
      console.error(error);
      window.alert("발주서 출력 파일을 만들지 못했습니다.");
    } finally {
      exportButton.disabled = false;
    }
  });

  imageWrap.appendChild(image);
  actions.append(exportButton);
  header.append(titleInput, meta, actions);
  card.append(header, imageWrap);
  orderSheetSnapshotPreview.appendChild(card);
}

function renderOrderSheetSnapshotList() {
  if (!(orderSheetSnapshotList instanceof HTMLElement)) {
    return;
  }

  orderSheetSnapshotList.innerHTML = "";

  if (!savedOrderSheetSnapshots.length) {
    const emptyState = document.createElement("div");
    emptyState.className = "snapshot-empty";
    emptyState.textContent = "저장된 발주서가 아직 없습니다.";
    orderSheetSnapshotList.appendChild(emptyState);
    return;
  }

  const fragment = document.createDocumentFragment();

  savedOrderSheetSnapshots.forEach((snapshot, index) => {
    const item = document.createElement("div");
    const button = document.createElement("button");
    const deleteButton = document.createElement("button");

    item.className = "snapshot-box-item";
    button.type = "button";
    button.className = `snapshot-box${snapshot.id === currentOrderSheetSnapshotId ? " is-active" : ""}`;
    button.textContent = snapshot.name?.trim() || `발주${index + 1}`;
    button.setAttribute("aria-pressed", snapshot.id === currentOrderSheetSnapshotId ? "true" : "false");
    deleteButton.type = "button";
    deleteButton.className = "snapshot-box__delete";
    deleteButton.textContent = "X";
    deleteButton.setAttribute("aria-label", `${snapshot.name?.trim() || `발주${index + 1}`} 삭제`);

    button.addEventListener("click", () => {
      currentOrderSheetSnapshotId = currentOrderSheetSnapshotId === snapshot.id ? null : snapshot.id;
      renderOrderSheetSnapshotList();
      renderOrderSheetSnapshotPreview();
    });

    deleteButton.addEventListener("click", () => {
      savedOrderSheetSnapshots = savedOrderSheetSnapshots.filter((savedSnapshot) => savedSnapshot.id !== snapshot.id);

      if (currentOrderSheetSnapshotId === snapshot.id) {
        currentOrderSheetSnapshotId = savedOrderSheetSnapshots[0]?.id ?? null;
      }

      renderOrderSheetSnapshotList();
      renderOrderSheetSnapshotPreview();
      saveState();
    });

    item.append(button, deleteButton);
    fragment.appendChild(item);
  });

  orderSheetSnapshotList.appendChild(fragment);
}

function openSnapshotModal() {
  renderSnapshotModal();
}

function closeSnapshotModal() {
  currentSnapshotId = null;
  renderSnapshotModal();
}

function syncPageActionButtons() {
  const isPageOne = currentAppPage === 1;

  if (snapshotSection) {
    snapshotSection.classList.toggle("is-active", isPageOne);
  }

  if (marginSnapshotSaveButton) {
    marginSnapshotSaveButton.classList.toggle("is-active", isPageOne);
    marginSnapshotSaveButton.classList.toggle("is-hidden", !isPageOne);
  }

  if (savedSheetsOpenButton) {
    savedSheetsOpenButton.classList.toggle("is-active", isPageOne);
    savedSheetsOpenButton.classList.toggle("is-hidden", !isPageOne);
  }
}

function renderAppPages() {
  appPagePanels.forEach((panel) => {
    panel.classList.toggle("is-active", Number(panel.dataset.appPage) === currentAppPage);
  });

  if (appPagePrev) {
    appPagePrev.disabled = currentAppPage <= 1;
  }

  if (appPageNext) {
    appPageNext.disabled = currentAppPage >= totalAppPages;
  }

  syncPageActionButtons();
}

function syncAppPageHistory(mode = "replace") {
  const nextState = {
    ...(window.history.state && typeof window.history.state === "object" ? window.history.state : {}),
    appPage: currentAppPage
  };

  if (mode === "push") {
    window.history.pushState(nextState, "");
    return;
  }

  window.history.replaceState(nextState, "");
}

function setAppPage(page, options = {}) {
  const {
    skipHistory = false,
    scrollBehavior = "smooth"
  } = options;

  if (page < 1 || page > totalAppPages || page === currentAppPage) {
    return;
  }

  currentAppPage = page;
  renderAppPages();
  saveState();

  if (!skipHistory) {
    syncAppPageHistory("push");
  }

  window.scrollTo({ top: 0, behavior: scrollBehavior });
}

function renderCalculatorTabs() {
  calculatorTabButtons.forEach((button) => {
    const isActive = button.dataset.calculatorTab === currentCalculatorTab;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  calculatorPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.calculatorPanel === currentCalculatorTab);
  });
}

function renderOrderTabs() {
  orderTabButtons.forEach((button) => {
    const isActive = button.dataset.orderTab === currentOrderTab;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  orderPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.orderPanel === currentOrderTab);
  });

  if (orderFabricItemSelect instanceof HTMLSelectElement) {
    orderFabricItemSelect.value = selectedOrderFabricItem;
    autosizeField(orderFabricItemSelect);
  }

  renderOrderFabricTable();
}

function renderOrderFabricTable() {
  const itemName = selectedOrderFabricItem || "반팔";
  const isExtended = isExtendedOrderFabricItem(itemName);
  const isOsOnly = isOsOnlyOrderFabricItem(itemName);
  const rowSequence = getOrderFabricRowSequence(itemName);
  const sleeveLabel = getOrderFabricSleeveLabel(itemName);
  const formula = getOrderFabricFormula(itemName);
  const mQty = parseOrderQuantity(orderFabricQuantities.m);
  const lQty = isOsOnly ? 0 : parseOrderQuantity(orderFabricQuantities.l);
  const totalQty = mQty + lQty;
  const bodyM = mQty * formula.body.m;
  const bodyL = lQty * formula.body.l;
  const sleeveM = mQty * formula.sleeve.m;
  const sleeveL = lQty * formula.sleeve.l;
  const ribM = mQty * formula.rib.m;
  const ribL = lQty * formula.rib.l;

  if (orderFabricHeader instanceof HTMLElement) {
    orderFabricHeader.textContent = itemName;
  }

  if (orderFabricJoinedMeta instanceof HTMLElement) {
    orderFabricJoinedMeta.classList.toggle("is-extended", isExtended);
  }

  if (orderFabricBodyNameInput instanceof HTMLInputElement) {
    orderFabricBodyNameInput.value = orderFabricMeta.bodyFabric;
    orderFabricBodyNameInput.style.order = "3";
  }

  if (orderFabricBodyColorInput instanceof HTMLInputElement) {
    orderFabricBodyColorInput.value = orderFabricMeta.bodyColor;
    orderFabricBodyColorInput.style.order = "4";
  }

  if (orderFabricSleeveNameInput instanceof HTMLInputElement) {
    orderFabricSleeveNameInput.hidden = !isExtended;
    orderFabricSleeveNameInput.value = orderFabricMeta.sleeveFabric;
  }

  if (orderFabricSleeveColorInput instanceof HTMLInputElement) {
    orderFabricSleeveColorInput.hidden = !isExtended;
    orderFabricSleeveColorInput.value = orderFabricMeta.sleeveColor;
  }

  if (orderFabricRibNameInput instanceof HTMLInputElement) {
    orderFabricRibNameInput.value = orderFabricMeta.ribFabric;
  }

  if (orderFabricRibColorInput instanceof HTMLInputElement) {
    orderFabricRibColorInput.value = orderFabricMeta.ribColor;
  }

  if (orderFabricMQtyInput instanceof HTMLInputElement) {
    orderFabricMQtyInput.value = formatOrderQuantity(orderFabricQuantities.m);
    autosizeField(orderFabricMQtyInput);
    orderFabricMQtyInput.setAttribute("aria-label", isOsOnly ? "OS 수량" : "M 수량");
  }

  if (orderFabricLQtyInput instanceof HTMLInputElement) {
    orderFabricLQtyInput.value = isOsOnly ? "" : formatOrderQuantity(orderFabricQuantities.l);
    orderFabricLQtyInput.disabled = isOsOnly;
    orderFabricLQtyInput.style.visibility = isOsOnly ? "hidden" : "visible";

    if (!isOsOnly) {
      autosizeField(orderFabricLQtyInput);
    }
  }

  if (orderFabricTotalQty instanceof HTMLElement) {
    orderFabricTotalQty.textContent = totalQty > 0 ? formatOrderQuantity(String(totalQty)) : "-";
  }

  if (orderFabricSizeLabel1 instanceof HTMLElement) {
    orderFabricSizeLabel1.textContent = isOsOnly ? "OS" : "M";
  }

  if (orderFabricSizeLabel2 instanceof HTMLElement) {
    orderFabricSizeLabel2.textContent = isOsOnly ? "" : "L";
  }

  if (orderFabricSizeTotalLabel instanceof HTMLElement) {
    orderFabricSizeTotalLabel.textContent = "합계";
  }

  if (orderFabricBodyM instanceof HTMLElement) {
    orderFabricBodyM.textContent = formatOrderAmount(bodyM);
  }

  if (orderFabricBodyL instanceof HTMLElement) {
    orderFabricBodyL.textContent = isOsOnly ? "" : formatOrderAmount(bodyL);
  }

  if (orderFabricBodyTotal instanceof HTMLElement) {
    orderFabricBodyTotal.textContent = formatOrderAmount(bodyM + bodyL);
  }

  if (orderFabricSleeveRow instanceof HTMLTableRowElement) {
    orderFabricSleeveRow.hidden = !isExtended;
  }

  if (orderFabricSleeveLabel instanceof HTMLElement) {
    orderFabricSleeveLabel.textContent = sleeveLabel;
  }

  if (orderFabricSleeveM instanceof HTMLElement) {
    orderFabricSleeveM.textContent = formatOrderAmount(sleeveM);
  }

  if (orderFabricSleeveL instanceof HTMLElement) {
    orderFabricSleeveL.textContent = isOsOnly ? "" : formatOrderAmount(sleeveL);
  }

  if (orderFabricSleeveTotal instanceof HTMLElement) {
    orderFabricSleeveTotal.textContent = formatOrderAmount(sleeveM + sleeveL);
  }

  if (orderFabricRibM instanceof HTMLElement) {
    orderFabricRibM.textContent = formatOrderAmount(ribM);
  }

  if (orderFabricRibL instanceof HTMLElement) {
    orderFabricRibL.textContent = isOsOnly ? "" : formatOrderAmount(ribL);
  }

  if (orderFabricRibTotal instanceof HTMLElement) {
    orderFabricRibTotal.textContent = formatOrderAmount(ribM + ribL);
  }

  const metaRowOrder = {
    body: 1,
    rib: 2,
    sleeve: 3
  };

  rowSequence.forEach((key, index) => {
    metaRowOrder[key] = index + 1;
  });

  if (orderFabricBodyNameInput instanceof HTMLInputElement) {
    orderFabricBodyNameInput.style.order = String((metaRowOrder.body * 2) + 1);
  }

  if (orderFabricBodyColorInput instanceof HTMLInputElement) {
    orderFabricBodyColorInput.style.order = String((metaRowOrder.body * 2) + 2);
  }

  if (orderFabricRibNameInput instanceof HTMLInputElement) {
    orderFabricRibNameInput.style.order = String((metaRowOrder.rib * 2) + 1);
  }

  if (orderFabricRibColorInput instanceof HTMLInputElement) {
    orderFabricRibColorInput.style.order = String((metaRowOrder.rib * 2) + 2);
  }

  if (orderFabricSleeveNameInput instanceof HTMLInputElement) {
    orderFabricSleeveNameInput.style.order = String((metaRowOrder.sleeve * 2) + 1);
  }

  if (orderFabricSleeveColorInput instanceof HTMLInputElement) {
    orderFabricSleeveColorInput.style.order = String((metaRowOrder.sleeve * 2) + 2);
  }

  if (orderFabricTableBody instanceof HTMLElement) {
    const rowMap = {
      body: orderFabricBodyRow,
      rib: orderFabricRibRow,
      sleeve: orderFabricSleeveRow
    };

    rowSequence.forEach((key) => {
      const row = rowMap[key];

      if (row instanceof HTMLTableRowElement) {
        orderFabricTableBody.appendChild(row);
      }
    });
  }

  renderOrderRequestSheet();
}

function renderOrderRequestSheet() {
  if (orderRequestDate instanceof HTMLElement) {
    orderRequestDate.textContent = formatOrderRequestDate();
  }

  if (orderRequestVendorInput instanceof HTMLInputElement) {
    orderRequestVendorInput.value = orderRequestVendor;
  }

  Object.entries(orderCompanyInputs).forEach(([key, input]) => {
    if (!(input instanceof HTMLInputElement)) {
      return;
    }

    input.value = orderCompanyInfo[key] ?? "";
  });

  if (!(orderRequestTableBody instanceof HTMLElement)) {
    return;
  }

  const totalRows = Math.max(6, orderRequestRows.length);
  const displayRows = Array.from({ length: totalRows }, (_, rowIndex) => (
    orderRequestRows[rowIndex] ?? createOrderRequestRowData()
  ));
  const addressSpans = buildMergedCellSpans(displayRows, "shippingAddress");
  const phoneSpans = buildMergedCellSpans(displayRows, "shippingPhone");
  const fragment = document.createDocumentFragment();

  for (let rowIndex = 0; rowIndex < totalRows; rowIndex += 1) {
    const row = document.createElement("tr");
    const requestRow = displayRows[rowIndex];

    const fabricNameCell = document.createElement("td");
    const fabricNameInput = document.createElement("input");
    fabricNameInput.type = "text";
    fabricNameInput.className = "order-request-sheet__input";
    fabricNameInput.value = requestRow.fabricName;
    fabricNameInput.setAttribute("data-order-request-row", String(rowIndex));
    fabricNameInput.setAttribute("data-order-request-key", "fabricName");
    fabricNameInput.setAttribute("aria-label", `원단명 ${rowIndex + 1}`);
    applyKoreanInputHints(fabricNameInput);
    fabricNameCell.appendChild(fabricNameInput);

    const colorCell = document.createElement("td");
    const colorInput = document.createElement("input");
    colorInput.type = "text";
    colorInput.className = "order-request-sheet__input";
    colorInput.value = requestRow.color;
    colorInput.setAttribute("data-order-request-row", String(rowIndex));
    colorInput.setAttribute("data-order-request-key", "color");
    colorInput.setAttribute("aria-label", `색상 ${rowIndex + 1}`);
    applyKoreanInputHints(colorInput);
    colorCell.appendChild(colorInput);

    const ydCell = document.createElement("td");
    ydCell.className = "order-request-sheet__cell--center";
    const ydInput = document.createElement("input");
    ydInput.type = "text";
    ydInput.className = "order-request-sheet__input order-request-sheet__input--center";
    ydInput.value = requestRow.yd && requestRow.yd !== "-" ? requestRow.yd : "";
    ydInput.setAttribute("data-order-request-row", String(rowIndex));
    ydInput.setAttribute("data-order-request-key", "yd");
    ydInput.setAttribute("aria-label", `야드 ${rowIndex + 1}`);
    ydInput.inputMode = "decimal";
    applyKoreanInputHints(ydInput);
    ydCell.appendChild(ydInput);

    const addressCell = document.createElement("td");
    const addressSpan = addressSpans[rowIndex];

    if (addressSpan !== 0) {
      if (addressSpan > 1) {
        addressCell.rowSpan = addressSpan;
      }

      const addressInput = document.createElement("input");
      addressInput.type = "text";
      addressInput.className = "order-request-sheet__input";
      addressInput.value = requestRow.shippingAddress;
      addressInput.setAttribute("data-order-request-row", String(rowIndex));
      addressInput.setAttribute("data-order-request-key", "shippingAddress");
      addressInput.setAttribute("data-order-request-span", String(Math.max(1, addressSpan)));
      addressInput.setAttribute("aria-label", `배송지 ${rowIndex + 1}`);
      applyKoreanInputHints(addressInput);
      addressCell.appendChild(addressInput);
    }

    const phoneCell = document.createElement("td");
    phoneCell.className = "order-request-sheet__cell--center";
    const phoneSpan = phoneSpans[rowIndex];

    if (phoneSpan !== 0) {
      if (phoneSpan > 1) {
        phoneCell.rowSpan = phoneSpan;
      }

      const phoneInput = document.createElement("input");
      phoneInput.type = "text";
      phoneInput.className = "order-request-sheet__input order-request-sheet__input--center";
      phoneInput.value = requestRow.shippingPhone;
      phoneInput.setAttribute("data-order-request-row", String(rowIndex));
      phoneInput.setAttribute("data-order-request-key", "shippingPhone");
      phoneInput.setAttribute("data-order-request-span", String(Math.max(1, phoneSpan)));
      phoneInput.setAttribute("aria-label", `배송지번호 ${rowIndex + 1}`);
      applyKoreanInputHints(phoneInput);
      phoneCell.appendChild(phoneInput);
    }

    row.append(fabricNameCell, colorCell, ydCell);

    if (addressSpan !== 0) {
      row.appendChild(addressCell);
    }

    if (phoneSpan !== 0) {
      row.appendChild(phoneCell);
    }

    fragment.appendChild(row);
  }

  orderRequestTableBody.replaceChildren(fragment);

  if (orderFabricUndoPage3Button instanceof HTMLButtonElement) {
    orderFabricUndoPage3Button.disabled = orderRequestHistory.length === 0;
  }
}

function renderFabricSubtabs() {
  fabricSubtabButtons.forEach((button) => {
    const isActive = button.dataset.fabricSubtab === currentFabricSubtab;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  fabricSubpanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.fabricSubpanel === currentFabricSubtab);
  });
}

function getCurrentOrderRequestSaveRows() {
  const rowSequence = getOrderFabricRowSequence();
  const formula = getOrderFabricFormula();
  const isOsOnly = isOsOnlyOrderFabricItem();
  const mQuantity = parseOrderQuantity(orderFabricQuantities.m);
  const lQuantity = isOsOnly ? 0 : parseOrderQuantity(orderFabricQuantities.l);
  const rowFactory = {
    body: createOrderRequestRowData({
      fabricName: orderFabricMeta.bodyFabric.trim(),
      color: orderFabricMeta.bodyColor.trim(),
      yd: formatOrderAmount((mQuantity * formula.body.m) + (lQuantity * formula.body.l))
    }),
    rib: createOrderRequestRowData({
      fabricName: orderFabricMeta.ribFabric.trim(),
      color: orderFabricMeta.ribColor.trim(),
      yd: formatOrderAmount((mQuantity * formula.rib.m) + (lQuantity * formula.rib.l))
    }),
    sleeve: createOrderRequestRowData({
      fabricName: orderFabricMeta.sleeveFabric.trim(),
      color: orderFabricMeta.sleeveColor.trim(),
      yd: formatOrderAmount((mQuantity * formula.sleeve.m) + (lQuantity * formula.sleeve.l))
    })
  };

  const rows = rowSequence.map((key) => rowFactory[key]).filter(Boolean);

  return rows.filter((row) => row.fabricName || row.color || (row.yd && row.yd !== "-"));
}

function createFabricDragCell() {
  const cell = document.createElement("td");
  const handle = document.createElement("button");

  cell.className = "calculator-drag-cell";
  handle.type = "button";
  handle.className = "calculator-drag-handle";
  handle.draggable = true;
  handle.setAttribute("aria-label", "행 드래그 이동");
  handle.textContent = "::";
  cell.appendChild(handle);

  return cell;
}

function createCalculatorDeleteCell(onDelete) {
  const cell = document.createElement("td");
  const button = document.createElement("button");

  cell.className = "calculator-delete-cell";
  button.type = "button";
  button.className = "calculator-delete-button";
  button.setAttribute("aria-label", "행 삭제");
  button.textContent = "-";
  button.addEventListener("click", onDelete);
  cell.appendChild(button);

  return cell;
}

function createMarginDeleteCell(onDelete) {
  const cell = document.createElement("td");
  const button = document.createElement("button");

  cell.className = "margin-delete-cell";
  button.type = "button";
  button.className = "margin-delete-button";
  button.setAttribute("aria-label", "행 삭제");
  button.textContent = "-";
  button.addEventListener("click", onDelete);
  cell.appendChild(button);

  return cell;
}

function setNavigationMeta(input, scope, row, col) {
  input.setAttribute("data-nav-scope", scope);
  input.setAttribute("data-nav-row", String(row));
  input.setAttribute("data-nav-col", String(col));
}

function getScopedInput(scope, row, col) {
  return document.querySelector(
    `[data-nav-scope="${scope}"][data-nav-row="${row}"][data-nav-col="${col}"]`
  );
}

function moveDynamicGridFocus(scope, row, col) {
  if (row < 0 || col < 0) {
    return;
  }

  focusInput(getScopedInput(scope, row, col));
}

function createFabricCellInput(tableKey, rowIndex, key) {
  const input = document.createElement("input");
  const isComputed = key === "ydUnitPrice";
  const keys = ["vendor", "fabric", "kgPerYd", "yd", "unitPrice", "ydUnitPrice"];
  const rows = getFabricRowsByTable(tableKey);

  input.className = "calculator-input";
  input.type = "text";
  input.value = rows[rowIndex]?.[key] ?? "";
  input.setAttribute("data-fabric-table", tableKey);
  input.setAttribute("data-fabric-row", String(rowIndex));
  input.setAttribute("data-fabric-key", key);
  setNavigationMeta(input, getFabricNavigationScope(tableKey), rowIndex, keys.indexOf(key));
  applyKoreanInputHints(input);

  if (key !== "vendor" && key !== "fabric") {
    input.inputMode = "decimal";
  }

  if (isComputed) {
    input.readOnly = true;
    input.classList.add("is-readonly");
    input.setAttribute("aria-readonly", "true");
  }

  autosizeField(input);

  return input;
}

function renderFabricTable(tableKey) {
  const tableBody = getFabricTableBodyElement(tableKey);
  const rows = getFabricRowsByTable(tableKey);

  if (!tableBody) {
    return;
  }

  tableBody.innerHTML = "";

  rows.forEach((row, rowIndex) => {
    const tableRow = document.createElement("tr");
    const keys = ["vendor", "fabric", "kgPerYd", "yd", "unitPrice", "ydUnitPrice"];

    tableRow.dataset.fabricTable = tableKey;
    tableRow.dataset.fabricRowIndex = String(rowIndex);
    syncFabricComputedRow(tableKey, rowIndex);
    tableRow.appendChild(createFabricDragCell());

    keys.forEach((key) => {
      const cell = document.createElement("td");
      cell.appendChild(createFabricCellInput(tableKey, rowIndex, key));
      tableRow.appendChild(cell);
    });

    tableRow.appendChild(createCalculatorDeleteCell(() => {
      rows.splice(rowIndex, 1);
      renderFabricTable(tableKey);
      saveState();
    }));

    tableBody.appendChild(tableRow);
  });

  renderCostingTable();
}

function createSewingCellInput(rowIndex, key) {
  const input = document.createElement("input");
  const keys = ["vendor", "item", "bodyUsage", "ribUsage", "unitPrice", "note"];

  input.className = "calculator-input";
  input.type = "text";
  input.value = sewingRows[rowIndex]?.[key] ?? "";
  input.setAttribute("data-sewing-row", String(rowIndex));
  input.setAttribute("data-sewing-key", key);
  setNavigationMeta(input, "calculator-sewing", rowIndex, keys.indexOf(key));
  applyKoreanInputHints(input);

  if (key === "bodyUsage" || key === "ribUsage" || key === "unitPrice") {
    input.inputMode = "decimal";
  }

  autosizeField(input);

  return input;
}

function renderSewingTable() {
  if (!sewingTableBody) {
    return;
  }

  sewingTableBody.innerHTML = "";

  sewingRows.forEach((row, rowIndex) => {
    const tableRow = document.createElement("tr");
    const keys = ["vendor", "item", "bodyUsage", "ribUsage", "unitPrice", "note"];

    tableRow.dataset.sewingRowIndex = String(rowIndex);
    tableRow.appendChild(createFabricDragCell());

    keys.forEach((key) => {
      const cell = document.createElement("td");
      cell.appendChild(createSewingCellInput(rowIndex, key));
      tableRow.appendChild(cell);
    });

    tableRow.appendChild(createCalculatorDeleteCell(() => {
      sewingRows.splice(rowIndex, 1);
      renderSewingTable();
      saveState();
    }));

    sewingTableBody.appendChild(tableRow);
  });

  syncRowActionButtons();
  renderCostingTable();
}

function createPrintingCellInput(rowIndex, key) {
  const input = document.createElement("input");
  const keys = ["vendor", "design", "unitPrice"];

  input.className = "calculator-input";
  input.type = "text";
  input.value = printingRows[rowIndex]?.[key] ?? "";
  input.setAttribute("data-printing-row", String(rowIndex));
  input.setAttribute("data-printing-key", key);
  setNavigationMeta(input, "calculator-printing", rowIndex, keys.indexOf(key));
  applyKoreanInputHints(input);

  if (key === "unitPrice") {
    input.inputMode = "decimal";
  }

  autosizeField(input);

  return input;
}

function createCostingTextInput(rowIndex, key, colIndex) {
  const input = document.createElement("input");

  input.className = "calculator-input";
  input.type = "text";
  input.value = costingRows[rowIndex]?.[key] ?? "";
  input.setAttribute("data-costing-row", String(rowIndex));
  input.setAttribute("data-costing-key", key);
  setNavigationMeta(input, "calculator-costing", rowIndex, colIndex);
  applyKoreanInputHints(input);

  if (key === "subsidiary") {
    input.inputMode = "decimal";
  }

  autosizeField(input);

  return input;
}

function createCostingReadonlyInput(rowIndex, key, colIndex, value) {
  const input = document.createElement("input");

  input.className = "calculator-input is-readonly";
  input.type = "text";
  input.value = value;
  input.readOnly = true;
  input.setAttribute("aria-readonly", "true");
  input.setAttribute("data-costing-row", String(rowIndex));
  input.setAttribute("data-costing-key", key);
  setNavigationMeta(input, "calculator-costing", rowIndex, colIndex);
  autosizeField(input);

  return input;
}

function createCostingSelect(rowIndex, key, options, colIndex) {
  const select = document.createElement("select");
  const defaultOption = document.createElement("option");
  const currentValue = costingRows[rowIndex]?.[key] ?? "";

  select.className = "calculator-input calculator-select";
  select.setAttribute("data-costing-row", String(rowIndex));
  select.setAttribute("data-costing-key", key);
  setNavigationMeta(select, "calculator-costing", rowIndex, colIndex);

  defaultOption.value = "";
  defaultOption.textContent = "해당없음";
  select.appendChild(defaultOption);

  options.forEach((optionValue) => {
    const option = document.createElement("option");
    option.value = optionValue;
    option.textContent = optionValue;
    select.appendChild(option);
  });

  if (currentValue && !options.includes(currentValue)) {
    costingRows[rowIndex][key] = "";
  }

  select.value = costingRows[rowIndex]?.[key] ?? "";
  applyKoreanInputHints(select);
  autosizeField(select);

  return select;
}

function createCostingStackLabel(text) {
  const label = document.createElement("span");
  label.className = "costing-field__label";
  label.textContent = text;
  return label;
}

function createCostingFabricCell(rowIndex) {
  const cell = document.createElement("td");
  const stack = document.createElement("div");
  const bodyField = document.createElement("div");
  const ribField = document.createElement("div");

  cell.className = "costing-cell";
  stack.className = "costing-stack";
  bodyField.className = "costing-field";
  ribField.className = "costing-field";

  bodyField.append(
    createCostingStackLabel("몸판"),
    createCostingSelect(rowIndex, "bodyFabric", getCostingFabricOptions("body"), 1)
  );
  ribField.append(
    createCostingStackLabel("립"),
    createCostingSelect(rowIndex, "ribFabric", getCostingFabricOptions("rib"), 2)
  );

  stack.append(bodyField, ribField);
  cell.appendChild(stack);

  return cell;
}

function createCostingUsageCell(rowIndex, usageType) {
  const cell = document.createElement("td");
  const stack = document.createElement("div");
  const itemLabel = document.createElement("span");
  const amount = document.createElement("div");
  const isBody = usageType === "body";
  const row = costingRows[rowIndex];

  cell.className = "costing-cell";
  stack.className = "costing-stack costing-stack--compact";
  itemLabel.className = "costing-field__label";
  itemLabel.textContent = "품목";
  amount.className = "costing-computed";
  amount.setAttribute("data-costing-display", usageType);
  amount.setAttribute("data-costing-display-row", String(rowIndex));
  amount.textContent = calculateCostingUsageAmount(row, usageType);
  autosizeDisplay(amount);

  stack.append(
    itemLabel,
    createCostingSelect(rowIndex, isBody ? "bodyItem" : "ribItem", getCostingSewingItemOptions(), isBody ? 3 : 4),
    amount
  );
  cell.appendChild(stack);

  return cell;
}

function createCostingAmountCell(rowIndex, key, options, colIndex, amountKind) {
  const cell = document.createElement("td");
  const stack = document.createElement("div");
  const label = document.createElement("span");
  const amount = document.createElement("div");
  const row = costingRows[rowIndex];

  cell.className = "costing-cell";
  stack.className = "costing-stack costing-stack--compact";
  label.className = "costing-field__label";
  label.textContent = amountKind === "printing" ? "디자인" : "품목";
  amount.className = "costing-computed";
  amount.setAttribute("data-costing-display", amountKind);
  amount.setAttribute("data-costing-display-row", String(rowIndex));
  amount.textContent = amountKind === "printing"
    ? calculateCostingPrintingAmount(row)
    : calculateCostingSewingAmount(row);
  autosizeDisplay(amount);

  stack.append(
    label,
    createCostingSelect(rowIndex, key, options, colIndex),
    amount
  );
  cell.appendChild(stack);

  return cell;
}

function syncCostingComputedDisplay(rowIndex) {
  const row = costingRows[rowIndex];
  const bodyDisplay = costingTableBody?.querySelector(
    `[data-costing-display="body"][data-costing-display-row="${rowIndex}"]`
  );
  const ribDisplay = costingTableBody?.querySelector(
    `[data-costing-display="rib"][data-costing-display-row="${rowIndex}"]`
  );

  if (bodyDisplay instanceof HTMLElement) {
    bodyDisplay.textContent = calculateCostingUsageAmount(row, "body");
    autosizeDisplay(bodyDisplay);
  }

  if (ribDisplay instanceof HTMLElement) {
    ribDisplay.textContent = calculateCostingUsageAmount(row, "rib");
    autosizeDisplay(ribDisplay);
  }

  const printingDisplay = costingTableBody?.querySelector(
    `[data-costing-display="printing"][data-costing-display-row="${rowIndex}"]`
  );
  const sewingDisplay = costingTableBody?.querySelector(
    `[data-costing-display="sewing"][data-costing-display-row="${rowIndex}"]`
  );
  const totalInput = costingTableBody?.querySelector(
    `[data-costing-key="total"][data-costing-row="${rowIndex}"]`
  );

  if (printingDisplay instanceof HTMLElement) {
    printingDisplay.textContent = calculateCostingPrintingAmount(row);
    autosizeDisplay(printingDisplay);
  }

  if (sewingDisplay instanceof HTMLElement) {
    sewingDisplay.textContent = calculateCostingSewingAmount(row);
    autosizeDisplay(sewingDisplay);
  }

  row.total = calculateCostingTotal(row);

  if (totalInput instanceof HTMLInputElement) {
    totalInput.value = row.total;
    autosizeField(totalInput);
  }
}

function renderPrintingTable() {
  if (!printingTableBody) {
    return;
  }

  printingTableBody.innerHTML = "";

  printingRows.forEach((row, rowIndex) => {
    const tableRow = document.createElement("tr");
    const keys = ["vendor", "design", "unitPrice"];

    tableRow.dataset.printingRowIndex = String(rowIndex);
    tableRow.appendChild(createFabricDragCell());

    keys.forEach((key) => {
      const cell = document.createElement("td");
      cell.appendChild(createPrintingCellInput(rowIndex, key));
      tableRow.appendChild(cell);
    });

    tableRow.appendChild(createCalculatorDeleteCell(() => {
      printingRows.splice(rowIndex, 1);
      renderPrintingTable();
      saveState();
    }));

    printingTableBody.appendChild(tableRow);
  });

  syncRowActionButtons();
  renderCostingTable();
}

function renderCostingTable() {
  if (!costingTableBody) {
    return;
  }

  costingTableBody.innerHTML = "";

  costingRows.forEach((row, rowIndex) => {
    const tableRow = document.createElement("tr");

    tableRow.dataset.costingRowIndex = String(rowIndex);
    tableRow.appendChild(createFabricDragCell());
    const designCell = document.createElement("td");
    const subsidiaryCell = document.createElement("td");
    const totalCell = document.createElement("td");

    designCell.appendChild(createCostingTextInput(rowIndex, "design", 0));
    subsidiaryCell.appendChild(createCostingTextInput(rowIndex, "subsidiary", 7));
    row.total = calculateCostingTotal(row);
    totalCell.appendChild(createCostingReadonlyInput(rowIndex, "total", 8, row.total));

    tableRow.append(
      designCell,
      createCostingFabricCell(rowIndex),
      createCostingUsageCell(rowIndex, "body"),
      createCostingUsageCell(rowIndex, "rib"),
      createCostingAmountCell(rowIndex, "printingDesign", getCostingPrintingOptions(), 5, "printing"),
      createCostingAmountCell(rowIndex, "sewingItem", getCostingSewingItemOptions(), 6, "sewing"),
      subsidiaryCell,
      totalCell
    );

    tableRow.appendChild(createCalculatorDeleteCell(() => {
      costingRows.splice(rowIndex, 1);
      renderCostingTable();
      saveState();
    }));

    costingTableBody.appendChild(tableRow);
  });

  syncRowActionButtons();
}

function getColumn(columnKey) {
  return columns.find((column) => column.key === columnKey);
}

function sanitizeCurrency(value) {
  const hasNegative = value.trim().startsWith("-");
  const digits = value.replace(/[^\d]/g, "");

  if (!digits) {
    return "";
  }

  return hasNegative ? `-${digits}` : digits;
}

function parseCurrency(value) {
  const digits = sanitizeCurrency(value);

  if (!digits) {
    return 0;
  }

  return Number(digits);
}

function formatCurrency(value) {
  const digits = sanitizeCurrency(value);

  if (!digits) {
    return "";
  }

  const amount = Number(digits);

  if (amount < 0) {
    return `-${Math.abs(amount).toLocaleString("ko-KR")}`;
  }

  return amount.toLocaleString("ko-KR");
}

function sanitizePercent(value) {
  const hasNegative = value.trim().startsWith("-");
  const cleaned = value.replace(/[^\d.]/g, "");
  const [integer = "", ...decimals] = cleaned.split(".");

  if (!integer && !decimals.length) {
    return "";
  }

  if (!decimals.length) {
    return hasNegative ? `-${integer}` : integer;
  }

  return `${hasNegative ? "-" : ""}${integer}.${decimals.join("")}`;
}

function formatPercent(value) {
  const cleaned = sanitizePercent(value);

  if (!cleaned) {
    return "";
  }

  return `${cleaned}%`;
}

function parsePercent(value) {
  const cleaned = sanitizePercent(value);

  if (!cleaned) {
    return 0;
  }

  return Number(cleaned);
}

function isNegativeDisplayValue(value) {
  const normalized = value.replace(/[,%()\s]/g, "");

  return normalized.startsWith("-") && normalized !== "-";
}

function updateNegativeState(element) {
  if (!(element instanceof HTMLElement)) {
    return;
  }

  const value = element instanceof HTMLInputElement ? element.value : element.textContent ?? "";
  element.classList.toggle("is-negative", isNegativeDisplayValue(value));
}

function updateFilledState(element) {
  if (!(element instanceof HTMLInputElement)) {
    return;
  }

  const isHighlightColumn = element.dataset.columnKey === "grossMargin" || element.dataset.columnKey === "operatingProfit";

  if (!isHighlightColumn) {
    return;
  }

  element.classList.toggle("is-filled", element.value.trim() !== "");
}

function isColumnVisible(columnKey) {
  return columnVisibility[columnKey] !== false;
}

function isRowLocked(rowIndex) {
  return Boolean(rowData[rowIndex]?.locked);
}

function applyColumnVisibility() {
  document.querySelectorAll("[data-column-key]").forEach((element) => {
    const columnKey = element.getAttribute("data-column-key");

    if (!columnKey || !hideableColumns.includes(columnKey)) {
      element.classList.remove("is-column-hidden");
      return;
    }

    element.classList.toggle("is-column-hidden", !isColumnVisible(columnKey));
  });
}

function getColumnBaseWidth(columnKey) {
  if (columnKey === "product") {
    return 190;
  }

  if (columnKey === "price" || columnKey === "retailPrice") {
    return 140;
  }

  if (columnKey === "marginRate" || columnKey === "profitRate" || columnKey === "bepRoas") {
    return 110;
  }

  return 118;
}

function updateTableMinWidth() {
  if (!marginTableGrid) {
    return;
  }

  const visibleWidth = columns.reduce((total, column) => {
    if (!isColumnVisible(column.key)) {
      return total;
    }

    return total + getColumnBaseWidth(column.key);
  }, 34);

  marginTableGrid.style.setProperty("--table-min-width", `${Math.max(visibleWidth, 920)}px`);
}

function formatDiscountPercent(value) {
  const rounded = Math.round(value * 10) / 10;

  if (Number.isInteger(rounded)) {
    return String(rounded);
  }

  return rounded.toFixed(1).replace(/\.0$/, "");
}

function getSelectedFeeRate() {
  return parsePercent(feeBoardPercentInputs[selectedPlatformIndex]?.value ?? "");
}

function calculateActualDiscountRate(rowIndex) {
  const retailPrice = parseCurrency(rowData[rowIndex]?.retailPrice ?? "");
  const price = parseCurrency(rowData[rowIndex]?.price ?? "");

  if (!retailPrice || !price) {
    return 0;
  }

  return ((retailPrice - price) / retailPrice) * 100;
}

function getEffectiveFeeRate(rowIndex) {
  const baseFeeRate = getSelectedFeeRate();

  if (!baseFeeRate) {
    return 0;
  }

  if (!getSelectedPlatformName().includes("무신사")) {
    return baseFeeRate;
  }

  const discountRate = Math.max(calculateActualDiscountRate(rowIndex), 0);
  const reduction = Math.floor(discountRate / 10);

  return Math.max(baseFeeRate - reduction, 0);
}

function calculateFeeRateLabel(rowIndex) {
  if (isRowLocked(rowIndex) && rowData[rowIndex]?.appliedFeeRate) {
    return rowData[rowIndex].appliedFeeRate;
  }

  const feeRate = getEffectiveFeeRate(rowIndex);

  if (!feeRate) {
    return "";
  }

  return `(${formatDiscountPercent(feeRate)}%)`;
}

function calculateDiscountLabel(rowIndex) {
  const discountRate = calculateActualDiscountRate(rowIndex);

  if (!discountRate) {
    return "";
  }

  return `(${formatDiscountPercent(discountRate)}%)`;
}

function calculateFeeValue(rowIndex) {
  const price = parseCurrency(rowData[rowIndex]?.price ?? "");
  const feeRate = getEffectiveFeeRate(rowIndex);

  if (!price || !feeRate) {
    return "";
  }

  return formatCurrency(String(Math.round(price * (feeRate / 100))));
}

function calculateCostVatValue(rowIndex) {
  const cost = parseCurrency(rowData[rowIndex]?.cost ?? "");

  if (!cost) {
    return "";
  }

  return formatCurrency(String(Math.round(cost * 1.1)));
}

function calculateVatValue(rowIndex) {
  const price = parseCurrency(rowData[rowIndex]?.price ?? "");
  const cost = parseCurrency(rowData[rowIndex]?.cost ?? "");
  const packaging = parseCurrency(rowData[rowIndex]?.packaging ?? "");
  const delivery = parseCurrency(rowData[rowIndex]?.delivery ?? "");

  if (!price && !cost && !packaging && !delivery) {
    return "";
  }

  const aValue = (price * 0.185) + cost + packaging + delivery;
  const vatValue = (price - (price / 1.1)) - (aValue - (aValue / 1.1));

  return formatCurrency(String(Math.round(vatValue)));
}

function calculateGrossMarginValue(rowIndex) {
  const price = parseCurrency(rowData[rowIndex]?.price ?? "");
  const fee = parseCurrency(rowData[rowIndex]?.fee ?? "");
  const costVat = parseCurrency(rowData[rowIndex]?.costVat ?? "");
  const packaging = parseCurrency(rowData[rowIndex]?.packaging ?? "");
  const delivery = parseCurrency(rowData[rowIndex]?.delivery ?? "");
  const vat = parseCurrency(rowData[rowIndex]?.vat ?? "");

  if (!price && !fee && !costVat && !packaging && !delivery && !vat) {
    return "";
  }

  const grossMargin = price - fee - costVat - packaging - delivery - vat;

  return formatCurrency(String(Math.round(grossMargin)));
}

function calculateMarginRateValue(rowIndex) {
  const price = parseCurrency(rowData[rowIndex]?.price ?? "");
  const grossMargin = parseCurrency(rowData[rowIndex]?.grossMargin ?? "");

  if (!price || !grossMargin) {
    return "";
  }

  return formatPercent(String(Math.round((grossMargin / price) * 1000) / 10));
}

function calculateIncomeTaxValue(rowIndex) {
  const grossMargin = parseCurrency(rowData[rowIndex]?.grossMargin ?? "");

  if (!grossMargin || !selectedIncomeTaxRate) {
    return "";
  }

  const incomeTax = 2 * (grossMargin * 0.5 * (selectedIncomeTaxRate / 100));

  return formatCurrency(String(Math.round(incomeTax)));
}

function calculateOperatingProfitValue(rowIndex) {
  const grossMargin = parseCurrency(rowData[rowIndex]?.grossMargin ?? "");
  const incomeTax = parseCurrency(rowData[rowIndex]?.incomeTax ?? "");

  if (!grossMargin && !incomeTax) {
    return "";
  }

  return formatCurrency(String(Math.round(grossMargin - incomeTax)));
}

function calculateProfitRateValue(rowIndex) {
  const price = parseCurrency(rowData[rowIndex]?.price ?? "");
  const operatingProfit = parseCurrency(rowData[rowIndex]?.operatingProfit ?? "");

  if (!price || !operatingProfit) {
    return "";
  }

  return formatPercent(String(Math.round((operatingProfit / price) * 1000) / 10));
}

function calculateBepRoasValue(rowIndex) {
  const marginRatePercent = parsePercent(rowData[rowIndex]?.marginRate ?? "");

  if (!marginRatePercent) {
    return "";
  }

  const marginRatio = marginRatePercent / 100;

  if (!marginRatio) {
    return "";
  }

  const bepRoasPercent = (1 / marginRatio) * 100;

  return formatPercent(String(Math.round(bepRoasPercent * 10) / 10));
}

function calculateDiscountedPriceValue(rowIndex, discountRate) {
  const retailPrice = parseCurrency(rowData[rowIndex]?.retailPrice ?? "");

  if (!retailPrice || !discountRate) {
    return "";
  }

  return formatCurrency(String(Math.round(retailPrice * (1 - discountRate / 100))));
}

function syncFeeCell(rowIndex) {
  const feeColumnIndex = columns.findIndex((column) => column.key === "fee");
  const feeInput = getMarginInput(rowIndex, feeColumnIndex);

  if (feeInput) {
    feeInput.value = rowData[rowIndex].fee;
    updateNegativeState(feeInput);
    updateFilledState(feeInput);
  }

  syncFeeBadge(rowIndex);
  resizeFeeInput(rowIndex);
}

function syncPriceCell(rowIndex) {
  const priceColumnIndex = columns.findIndex((column) => column.key === "price");
  const priceInput = getMarginInput(rowIndex, priceColumnIndex);

  if (priceInput) {
    priceInput.value = rowData[rowIndex].price;
    updateNegativeState(priceInput);
    updateFilledState(priceInput);
  }
}

function syncCostVatCell(rowIndex) {
  const costVatColumnIndex = columns.findIndex((column) => column.key === "costVat");
  const costVatInput = getMarginInput(rowIndex, costVatColumnIndex);

  if (costVatInput) {
    costVatInput.value = rowData[rowIndex].costVat;
    updateNegativeState(costVatInput);
    updateFilledState(costVatInput);
  }
}

function syncVatCell(rowIndex) {
  const vatColumnIndex = columns.findIndex((column) => column.key === "vat");
  const vatInput = getMarginInput(rowIndex, vatColumnIndex);

  if (vatInput) {
    vatInput.value = rowData[rowIndex].vat;
    updateNegativeState(vatInput);
    updateFilledState(vatInput);
  }
}

function syncGrossMarginCell(rowIndex) {
  const grossMarginColumnIndex = columns.findIndex((column) => column.key === "grossMargin");
  const grossMarginInput = getMarginInput(rowIndex, grossMarginColumnIndex);

  if (grossMarginInput) {
    grossMarginInput.value = rowData[rowIndex].grossMargin;
    updateNegativeState(grossMarginInput);
    updateFilledState(grossMarginInput);
  }
}

function syncMarginRateCell(rowIndex) {
  const marginRateColumnIndex = columns.findIndex((column) => column.key === "marginRate");
  const marginRateInput = getMarginInput(rowIndex, marginRateColumnIndex);

  if (marginRateInput) {
    marginRateInput.value = rowData[rowIndex].marginRate;
    updateNegativeState(marginRateInput);
    updateFilledState(marginRateInput);
  }
}

function syncIncomeTaxCell(rowIndex) {
  const incomeTaxColumnIndex = columns.findIndex((column) => column.key === "incomeTax");
  const incomeTaxInput = getMarginInput(rowIndex, incomeTaxColumnIndex);

  if (incomeTaxInput) {
    incomeTaxInput.value = rowData[rowIndex].incomeTax;
    updateNegativeState(incomeTaxInput);
    updateFilledState(incomeTaxInput);
  }
}

function syncOperatingProfitCell(rowIndex) {
  const operatingProfitColumnIndex = columns.findIndex((column) => column.key === "operatingProfit");
  const operatingProfitInput = getMarginInput(rowIndex, operatingProfitColumnIndex);

  if (operatingProfitInput) {
    operatingProfitInput.value = rowData[rowIndex].operatingProfit;
    updateNegativeState(operatingProfitInput);
    updateFilledState(operatingProfitInput);
  }
}

function syncProfitRateCell(rowIndex) {
  const profitRateColumnIndex = columns.findIndex((column) => column.key === "profitRate");
  const profitRateInput = getMarginInput(rowIndex, profitRateColumnIndex);

  if (profitRateInput) {
    profitRateInput.value = rowData[rowIndex].profitRate;
    updateNegativeState(profitRateInput);
    updateFilledState(profitRateInput);
  }
}

function syncBepRoasCell(rowIndex) {
  const bepRoasColumnIndex = columns.findIndex((column) => column.key === "bepRoas");
  const bepRoasInput = getMarginInput(rowIndex, bepRoasColumnIndex);

  if (bepRoasInput) {
    bepRoasInput.value = rowData[rowIndex].bepRoas;
    updateNegativeState(bepRoasInput);
    updateFilledState(bepRoasInput);
  }
}

function getDiscountBadge(rowIndex) {
  return document.querySelector(`[data-discount-row="${rowIndex}"]`);
}

function getFeeBadge(rowIndex) {
  return document.querySelector(`[data-fee-rate-row="${rowIndex}"]`);
}

function syncDiscountBadge(rowIndex) {
  const badge = getDiscountBadge(rowIndex);

  if (badge) {
    badge.textContent = calculateDiscountLabel(rowIndex);
    updateNegativeState(badge);
  }
}

function syncFeeBadge(rowIndex) {
  const badge = getFeeBadge(rowIndex);

  if (badge) {
    badge.textContent = calculateFeeRateLabel(rowIndex);
    updateNegativeState(badge);
  }
}

function resizePriceInput(rowIndex) {
  const priceColumnIndex = columns.findIndex((column) => column.key === "price");
  const priceInput = getMarginInput(rowIndex, priceColumnIndex);

  if (!priceInput) {
    return;
  }

  const contentLength = Math.max(priceInput.value.length, 1);
  priceInput.style.width = `${Math.max(contentLength + 1.4, 6.5)}ch`;
}

function resizeFeeInput(rowIndex) {
  const feeColumnIndex = columns.findIndex((column) => column.key === "fee");
  const feeInput = getMarginInput(rowIndex, feeColumnIndex);

  if (!feeInput) {
    return;
  }

  const contentLength = Math.max(feeInput.value.length, 1);
  feeInput.style.width = `${Math.max(contentLength + 1.2, 6)}ch`;
}

function recalculateFee(rowIndex) {
  rowData[rowIndex].fee = calculateFeeValue(rowIndex);
  syncFeeCell(rowIndex);
}

function recalculateCostVat(rowIndex) {
  rowData[rowIndex].costVat = calculateCostVatValue(rowIndex);
  syncCostVatCell(rowIndex);
}

function recalculateVat(rowIndex) {
  rowData[rowIndex].vat = calculateVatValue(rowIndex);
  syncVatCell(rowIndex);
}

function recalculateGrossMargin(rowIndex) {
  rowData[rowIndex].grossMargin = calculateGrossMarginValue(rowIndex);
  syncGrossMarginCell(rowIndex);
  recalculateMarginRate(rowIndex);
  recalculateIncomeTax(rowIndex);
}

function recalculateMarginRate(rowIndex) {
  rowData[rowIndex].marginRate = calculateMarginRateValue(rowIndex);
  syncMarginRateCell(rowIndex);
  recalculateBepRoas(rowIndex);
}

function recalculateIncomeTax(rowIndex) {
  rowData[rowIndex].incomeTax = calculateIncomeTaxValue(rowIndex);
  syncIncomeTaxCell(rowIndex);
  recalculateOperatingProfit(rowIndex);
}

function recalculateOperatingProfit(rowIndex) {
  rowData[rowIndex].operatingProfit = calculateOperatingProfitValue(rowIndex);
  syncOperatingProfitCell(rowIndex);
  recalculateProfitRate(rowIndex);
}

function recalculateProfitRate(rowIndex) {
  rowData[rowIndex].profitRate = calculateProfitRateValue(rowIndex);
  syncProfitRateCell(rowIndex);
}

function recalculateBepRoas(rowIndex) {
  rowData[rowIndex].bepRoas = calculateBepRoasValue(rowIndex);
  syncBepRoasCell(rowIndex);
}

function recalculateDerivedRow(rowIndex) {
  if (isRowLocked(rowIndex)) {
    return;
  }

  rowData[rowIndex].fee = calculateFeeValue(rowIndex);
  rowData[rowIndex].appliedFeeRate = calculateFeeRateLabel(rowIndex);
  syncFeeCell(rowIndex);

  rowData[rowIndex].costVat = calculateCostVatValue(rowIndex);
  syncCostVatCell(rowIndex);

  rowData[rowIndex].vat = calculateVatValue(rowIndex);
  syncVatCell(rowIndex);

  rowData[rowIndex].grossMargin = calculateGrossMarginValue(rowIndex);
  syncGrossMarginCell(rowIndex);

  rowData[rowIndex].marginRate = calculateMarginRateValue(rowIndex);
  syncMarginRateCell(rowIndex);

  rowData[rowIndex].incomeTax = calculateIncomeTaxValue(rowIndex);
  syncIncomeTaxCell(rowIndex);

  rowData[rowIndex].operatingProfit = calculateOperatingProfitValue(rowIndex);
  syncOperatingProfitCell(rowIndex);

  rowData[rowIndex].profitRate = calculateProfitRateValue(rowIndex);
  syncProfitRateCell(rowIndex);

  rowData[rowIndex].bepRoas = calculateBepRoasValue(rowIndex);
  syncBepRoasCell(rowIndex);

  syncDiscountBadge(rowIndex);
  syncFeeBadge(rowIndex);
  resizePriceInput(rowIndex);
  resizeFeeInput(rowIndex);
}

function recalculateAllDerivedRows() {
  rowData.forEach((_, rowIndex) => {
    if (isRowLocked(rowIndex)) {
      return;
    }

    rowData[rowIndex].fee = calculateFeeValue(rowIndex);
    rowData[rowIndex].appliedFeeRate = calculateFeeRateLabel(rowIndex);
    rowData[rowIndex].costVat = calculateCostVatValue(rowIndex);
    rowData[rowIndex].vat = calculateVatValue(rowIndex);
    rowData[rowIndex].grossMargin = calculateGrossMarginValue(rowIndex);
    rowData[rowIndex].marginRate = calculateMarginRateValue(rowIndex);
    rowData[rowIndex].incomeTax = calculateIncomeTaxValue(rowIndex);
    rowData[rowIndex].operatingProfit = calculateOperatingProfitValue(rowIndex);
    rowData[rowIndex].profitRate = calculateProfitRateValue(rowIndex);
    rowData[rowIndex].bepRoas = calculateBepRoasValue(rowIndex);
  });
}

function recalculateAllFees() {
  rowData.forEach((_, rowIndex) => {
    rowData[rowIndex].fee = calculateFeeValue(rowIndex);
  });
}

function recalculateAllCostVat() {
  rowData.forEach((_, rowIndex) => {
    rowData[rowIndex].costVat = calculateCostVatValue(rowIndex);
  });
}

function recalculateAllVat() {
  rowData.forEach((_, rowIndex) => {
    rowData[rowIndex].vat = calculateVatValue(rowIndex);
  });
}

function recalculateAllGrossMargin() {
  rowData.forEach((_, rowIndex) => {
    rowData[rowIndex].grossMargin = calculateGrossMarginValue(rowIndex);
    rowData[rowIndex].marginRate = calculateMarginRateValue(rowIndex);
    rowData[rowIndex].incomeTax = calculateIncomeTaxValue(rowIndex);
    rowData[rowIndex].operatingProfit = calculateOperatingProfitValue(rowIndex);
    rowData[rowIndex].profitRate = calculateProfitRateValue(rowIndex);
    rowData[rowIndex].bepRoas = calculateBepRoasValue(rowIndex);
  });
}

function applyDiscountRateToRow(rowIndex, discountRate) {
  if (isRowLocked(rowIndex)) {
    return;
  }

  rowData[rowIndex].price = calculateDiscountedPriceValue(rowIndex, discountRate);
  syncPriceCell(rowIndex);
  recalculateDerivedRow(rowIndex);
}

function applyDiscountRateToAllRows(discountRate) {
  rowData.forEach((_, rowIndex) => {
    if (isRowLocked(rowIndex)) {
      return;
    }

    rowData[rowIndex].price = calculateDiscountedPriceValue(rowIndex, discountRate);
  });
  recalculateAllDerivedRows();
}

function createPriceCellContent(rowIndex, column) {
  const wrapper = document.createElement("div");
  const input = createInput(rowIndex, column);
  const badge = document.createElement("span");

  wrapper.className = "cell-inline";
  input.classList.add("cell-input--inline");
  badge.className = "cell-discount";
  badge.setAttribute("data-discount-row", String(rowIndex));
  badge.textContent = calculateDiscountLabel(rowIndex);
  updateNegativeState(input);
  updateNegativeState(badge);

  wrapper.append(input, badge);

  requestAnimationFrame(() => {
    resizePriceInput(rowIndex);
  });

  return wrapper;
}

function createFeeCellContent(rowIndex, column) {
  const wrapper = document.createElement("div");
  const input = createInput(rowIndex, column);
  const badge = document.createElement("span");

  wrapper.className = "cell-inline";
  input.classList.add("cell-input--badge");
  badge.className = "cell-discount";
  badge.setAttribute("data-fee-rate-row", String(rowIndex));
  badge.textContent = calculateFeeRateLabel(rowIndex);
  updateNegativeState(input);
  updateNegativeState(badge);

  wrapper.append(input, badge);

  requestAnimationFrame(() => {
    resizeFeeInput(rowIndex);
  });

  return wrapper;
}

function createInput(rowIndex, column) {
  const input = document.createElement("input");
  input.className = column.className;
  input.type = column.type;
  input.value = rowData[rowIndex][column.key];
  input.placeholder = column.placeholder ?? "";
  input.setAttribute("data-row-index", String(rowIndex));
  input.setAttribute("data-column-key", column.key);
  setNavigationMeta(input, "margin-table", rowIndex, columns.indexOf(column));
  input.setAttribute("aria-label", `${rowIndex + 1}행 ${column.label}`);
  applyKoreanInputHints(input);

  if (column.inputMode) {
    input.inputMode = column.inputMode;
  }

  if (column.key === "product") {
    input.inputMode = "text";
  }

  if (
    isRowLocked(rowIndex) ||
    column.key === "fee" ||
    column.key === "costVat" ||
    column.key === "vat" ||
    column.key === "grossMargin" ||
    column.key === "marginRate" ||
    column.key === "incomeTax" ||
    column.key === "operatingProfit" ||
    column.key === "profitRate" ||
    column.key === "bepRoas"
  ) {
    input.readOnly = true;
    input.setAttribute("aria-readonly", "true");
  }

  updateNegativeState(input);
  updateFilledState(input);

  return input;
}

function createCell(rowIndex, column) {
  const cell = document.createElement("td");
  cell.setAttribute("data-column-key", column.key);

  if (column.key === "price") {
    cell.appendChild(createPriceCellContent(rowIndex, column));
  } else if (column.key === "fee") {
    cell.appendChild(createFeeCellContent(rowIndex, column));
  } else {
    cell.appendChild(createInput(rowIndex, column));
  }

  return cell;
}

function createLockButton(rowIndex) {
  const item = document.createElement("div");
  const button = document.createElement("button");
  const locked = isRowLocked(rowIndex);

  item.className = `row-lock-item${locked ? " is-active" : ""}`;
  button.type = "button";
  button.className = `row-lock-button${locked ? " is-active" : ""}`;
  button.textContent = locked ? "[해제]" : "[고정]";
  button.setAttribute("aria-pressed", locked ? "true" : "false");
  button.setAttribute("aria-label", locked ? "행 고정 해제" : "행 고정");
  button.addEventListener("click", () => {
    rowData[rowIndex].locked = !locked;

    if (!rowData[rowIndex].locked) {
      recalculateDerivedRow(rowIndex);
    }

    updateTable(currentPage);
    saveState();
  });

  item.appendChild(button);
  return item;
}

function createDragCell() {
  const cell = document.createElement("td");
  const handle = document.createElement("button");

  cell.className = "row-drag-cell";
  handle.type = "button";
  handle.className = "row-drag-handle";
  handle.draggable = true;
  handle.setAttribute("aria-label", "행 드래그 이동");
  handle.textContent = "::";
  cell.appendChild(handle);

  return cell;
}

function focusInput(input) {
  if (!(input instanceof HTMLInputElement) && !(input instanceof HTMLSelectElement)) {
    return;
  }

  input.focus();

  if (input instanceof HTMLSelectElement) {
    return;
  }

  if (input.dataset.columnKey === "product") {
    const cursor = input.value.length;
    input.setSelectionRange(cursor, cursor);
    return;
  }

  input.select();
}

function getMarginInput(row, col) {
  return getScopedInput("margin-table", row, col);
}

function getFeeBoardInput(row, col) {
  return getScopedInput("fee-board", row, col);
}

function updateTable(pageOrFocusTarget, maybeFocusTarget) {
  const focusTarget = typeof pageOrFocusTarget === "object" && pageOrFocusTarget !== null
    ? pageOrFocusTarget
    : maybeFocusTarget;

  currentPage = 1;
  renderTable();
  applyColumnVisibility();
  updateTableMinWidth();
  syncRowActionButtons();
  saveState();

  if (!focusTarget) {
    return;
  }

  requestAnimationFrame(() => {
    focusInput(getMarginInput(focusTarget.row, focusTarget.col));
  });
}

function assignFeeBoardNavigation() {
  feeBoardRows.forEach((row, rowIndex) => {
    const inputs = row.querySelectorAll(".fee-board__input");

    inputs.forEach((input, colIndex) => {
      setNavigationMeta(input, "fee-board", rowIndex, colIndex);
      applyKoreanInputHints(input);
    });
  });
}

function renderPlatformButtons() {
  if (!platformSelector) {
    return;
  }

  platformSelector.innerHTML = "";

  feeBoardPlatformInputs.forEach((input, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `platform-selector__button${index === selectedPlatformIndex ? " is-active" : ""}`;
    button.textContent = getPlatformName(index);
    button.dataset.platformIndex = String(index);
    button.setAttribute("aria-pressed", index === selectedPlatformIndex ? "true" : "false");
    button.addEventListener("click", () => {
      selectedPlatformIndex = index;
      recalculateAllDerivedRows();
      renderPlatformButtons();
      updateTable(currentPage);
      saveState();
    });
    platformSelector.appendChild(button);
  });
}

function renderDiscountButtons() {
  if (!discountSelector) {
    return;
  }

  discountSelector.innerHTML = "";

  discountRates.forEach((rate) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `discount-selector__button${rate === selectedDiscountRate ? " is-active" : ""}`;
    button.textContent = `${rate}%`;
    button.setAttribute("aria-pressed", rate === selectedDiscountRate ? "true" : "false");
    button.addEventListener("click", () => {
      selectedDiscountRate = rate;
      applyDiscountRateToAllRows(rate);
      renderDiscountButtons();
      updateTable(currentPage);
      saveState();
    });
    discountSelector.appendChild(button);
  });
}

function renderIncomeTaxButtons() {
  if (!taxRateSelector) {
    return;
  }

  taxRateSelector.innerHTML = "";

  incomeTaxRates.forEach((rate) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = `tax-rate-selector__button${rate === selectedIncomeTaxRate ? " is-active" : ""}`;
    button.textContent = `${rate}%`;
    button.setAttribute("aria-pressed", rate === selectedIncomeTaxRate ? "true" : "false");
    button.setAttribute("aria-label", `종소세 ${rate}% 선택`);
    button.addEventListener("click", () => {
      selectedIncomeTaxRate = rate;
      recalculateAllDerivedRows();
      renderIncomeTaxButtons();
      updateTable(currentPage);
      saveState();
    });

    taxRateSelector.appendChild(button);
  });
}

function renderColumnToggles() {
  if (!columnToggle) {
    return;
  }

  columnToggle.innerHTML = "";

  hideableColumns.forEach((columnKey) => {
    const column = getColumn(columnKey);
    const isActive = isColumnVisible(columnKey);
    const item = document.createElement("div");
    const label = document.createElement("span");
    const button = document.createElement("button");

    item.className = "column-toggle__item";
    label.className = "column-toggle__label";
    label.textContent = column?.label ?? columnKey;
    button.type = "button";
    button.className = `column-toggle__button${isActive ? " is-active" : ""}`;
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
    button.setAttribute("aria-label", `${column?.label ?? columnKey} 열 ${isActive ? "보임" : "숨김"}`);
    button.title = column?.label ?? columnKey;
    button.addEventListener("click", () => {
      columnVisibility[columnKey] = !isActive;
      renderColumnToggles();
      updateTable(currentPage);
      saveState();
    });

    item.append(label, button);
    columnToggle.appendChild(item);
  });
}

function moveFeeBoardFocus(row, col) {
  if (row < 0 || row >= feeBoardRows.length || col < 0 || col > 1) {
    return;
  }

  focusInput(getFeeBoardInput(row, col));
}

function moveMarginTableFocus(row, col) {
  if (row < 0 || row >= getMarginRowCount() || col < 0 || col >= columns.length) {
    return;
  }

  focusInput(getMarginInput(row, col));
}

function moveScopedGridFocus(scope, row, col) {
  moveDynamicGridFocus(scope, row, col);
}

function handleSpreadsheetNavigation(event) {
  const target = event.target;

  if (!(target instanceof HTMLInputElement) && !(target instanceof HTMLSelectElement)) {
    return;
  }

  const scope = target.dataset.navScope;
  const row = Number(target.dataset.navRow);
  const col = Number(target.dataset.navCol);

  if (!scope || Number.isNaN(row) || Number.isNaN(col)) {
    return;
  }

  if (target instanceof HTMLSelectElement && event.key.startsWith("Arrow")) {
    return;
  }

  let nextRow = row;
  let nextCol = col;
  let shouldMove = true;

  switch (event.key) {
    case "ArrowLeft":
      nextCol -= 1;
      break;
    case "ArrowRight":
      nextCol += 1;
      break;
    case "ArrowUp":
      nextRow -= 1;
      break;
    case "ArrowDown":
      nextRow += 1;
      break;
    case "Enter":
      nextRow += event.shiftKey ? -1 : 1;
      break;
    case "Tab":
      nextCol += event.shiftKey ? -1 : 1;
      break;
    default:
      shouldMove = false;
  }

  if (!shouldMove) {
    return;
  }

  event.preventDefault();

  if (scope === "fee-board") {
    moveFeeBoardFocus(nextRow, nextCol);
    return;
  }

  if (scope === "margin-table") {
    moveMarginTableFocus(nextRow, nextCol);
    return;
  }

  if (scope.startsWith("calculator-")) {
    moveScopedGridFocus(scope, nextRow, nextCol);
  }
}

function renderTable() {
  tableBody.innerHTML = "";

  if (rowLockRailBody) {
    rowLockRailBody.innerHTML = "";
  }

  for (let rowIndex = 0; rowIndex < rowData.length; rowIndex += 1) {
    const row = document.createElement("tr");
    row.dataset.rowIndex = String(rowIndex);
    row.classList.toggle("is-locked", isRowLocked(rowIndex));
    row.appendChild(createDragCell());

    columns.forEach((column) => {
      row.appendChild(createCell(rowIndex, column));
    });

    row.appendChild(
      createMarginDeleteCell(() => {
        rowData.splice(rowIndex, 1);
        updateTable();
      })
    );

    tableBody.appendChild(row);

    if (rowLockRailBody) {
      rowLockRailBody.appendChild(createLockButton(rowIndex));
    }
  }
}

function moveRow(sourceIndex, targetIndex) {
  if (
    sourceIndex === targetIndex ||
    sourceIndex < 0 ||
    targetIndex < 0 ||
    sourceIndex >= rowData.length ||
    targetIndex >= rowData.length
  ) {
    return;
  }

  const [movedRow] = rowData.splice(sourceIndex, 1);
  rowData.splice(targetIndex, 0, movedRow);
}

function moveFabricRow(tableKey, sourceIndex, targetIndex) {
  const rows = getFabricRowsByTable(tableKey);

  if (
    sourceIndex === targetIndex ||
    sourceIndex < 0 ||
    targetIndex < 0 ||
    sourceIndex >= rows.length ||
    targetIndex >= rows.length
  ) {
    return;
  }

  const [movedRow] = rows.splice(sourceIndex, 1);
  rows.splice(targetIndex, 0, movedRow);
}

function moveSewingRow(sourceIndex, targetIndex) {
  if (
    sourceIndex === targetIndex ||
    sourceIndex < 0 ||
    targetIndex < 0 ||
    sourceIndex >= sewingRows.length ||
    targetIndex >= sewingRows.length
  ) {
    return;
  }

  const [movedRow] = sewingRows.splice(sourceIndex, 1);
  sewingRows.splice(targetIndex, 0, movedRow);
}

function movePrintingRow(sourceIndex, targetIndex) {
  if (
    sourceIndex === targetIndex ||
    sourceIndex < 0 ||
    targetIndex < 0 ||
    sourceIndex >= printingRows.length ||
    targetIndex >= printingRows.length
  ) {
    return;
  }

  const [movedRow] = printingRows.splice(sourceIndex, 1);
  printingRows.splice(targetIndex, 0, movedRow);
}

function moveCostingRow(sourceIndex, targetIndex) {
  if (
    sourceIndex === targetIndex ||
    sourceIndex < 0 ||
    targetIndex < 0 ||
    sourceIndex >= costingRows.length ||
    targetIndex >= costingRows.length
  ) {
    return;
  }

  const [movedRow] = costingRows.splice(sourceIndex, 1);
  costingRows.splice(targetIndex, 0, movedRow);
}

function renderAllFabricTables() {
  renderFabricTable("body");
  renderFabricTable("rib");
  syncRowActionButtons();
}

function syncRowActionButtons() {
  return;
}

function registerSewingTableInteractions() {
  if (!sewingTableBody) {
    return;
  }

  sewingTableBody.addEventListener("input", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    const rowIndex = Number(target.dataset.sewingRow);
    const key = target.dataset.sewingKey;

    if (Number.isNaN(rowIndex) || !key || !sewingRows[rowIndex]) {
      return;
    }

    if (key === "bodyUsage" || key === "ribUsage" || key === "unitPrice") {
      target.value = sanitizeFabricDecimal(target.value);
    }

    sewingRows[rowIndex][key] = target.value;
    autosizeField(target);
    renderCostingTable();
    saveState();
  });

  sewingTableBody.addEventListener("dragstart", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement) || !target.classList.contains("calculator-drag-handle")) {
      return;
    }

    const row = target.closest("tr");

    if (!(row instanceof HTMLTableRowElement)) {
      return;
    }

    sewingDraggingRowIndex = Number(row.dataset.sewingRowIndex);
    row.classList.add("is-dragging");

    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", String(sewingDraggingRowIndex));
    }
  });

  sewingTableBody.addEventListener("dragover", (event) => {
    const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

    if (!(row instanceof HTMLTableRowElement) || sewingDraggingRowIndex === null) {
      return;
    }

    event.preventDefault();
    row.classList.add("is-drop-target");
  });

  sewingTableBody.addEventListener("dragleave", (event) => {
    const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

    if (row instanceof HTMLTableRowElement) {
      row.classList.remove("is-drop-target");
    }
  });

  sewingTableBody.addEventListener("drop", (event) => {
    const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

    if (!(row instanceof HTMLTableRowElement) || sewingDraggingRowIndex === null) {
      return;
    }

    event.preventDefault();
    row.classList.remove("is-drop-target");

    const targetRowIndex = Number(row.dataset.sewingRowIndex);

    if (Number.isNaN(targetRowIndex)) {
      return;
    }

    moveSewingRow(sewingDraggingRowIndex, targetRowIndex);
    sewingDraggingRowIndex = null;
    renderSewingTable();
    saveState();
  });

  sewingTableBody.addEventListener("dragend", () => {
    sewingDraggingRowIndex = null;
    sewingTableBody.querySelectorAll("tr").forEach((row) => {
      row.classList.remove("is-dragging", "is-drop-target");
    });
  });
}

function registerPrintingTableInteractions() {
  if (!printingTableBody) {
    return;
  }

  printingTableBody.addEventListener("input", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    const rowIndex = Number(target.dataset.printingRow);
    const key = target.dataset.printingKey;

    if (Number.isNaN(rowIndex) || !key || !printingRows[rowIndex]) {
      return;
    }

    if (key === "unitPrice") {
      target.value = sanitizeFabricDecimal(target.value);
    }

    printingRows[rowIndex][key] = target.value;
    autosizeField(target);
    renderCostingTable();
    saveState();
  });

  printingTableBody.addEventListener("dragstart", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement) || !target.classList.contains("calculator-drag-handle")) {
      return;
    }

    const row = target.closest("tr");

    if (!(row instanceof HTMLTableRowElement)) {
      return;
    }

    printingDraggingRowIndex = Number(row.dataset.printingRowIndex);
    row.classList.add("is-dragging");

    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", String(printingDraggingRowIndex));
    }
  });

  printingTableBody.addEventListener("dragover", (event) => {
    const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

    if (!(row instanceof HTMLTableRowElement) || printingDraggingRowIndex === null) {
      return;
    }

    event.preventDefault();
    row.classList.add("is-drop-target");
  });

  printingTableBody.addEventListener("dragleave", (event) => {
    const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

    if (row instanceof HTMLTableRowElement) {
      row.classList.remove("is-drop-target");
    }
  });

  printingTableBody.addEventListener("drop", (event) => {
    const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

    if (!(row instanceof HTMLTableRowElement) || printingDraggingRowIndex === null) {
      return;
    }

    event.preventDefault();
    row.classList.remove("is-drop-target");

    const targetRowIndex = Number(row.dataset.printingRowIndex);

    if (Number.isNaN(targetRowIndex)) {
      return;
    }

    movePrintingRow(printingDraggingRowIndex, targetRowIndex);
    printingDraggingRowIndex = null;
    renderPrintingTable();
    saveState();
  });

  printingTableBody.addEventListener("dragend", () => {
    printingDraggingRowIndex = null;
    printingTableBody.querySelectorAll("tr").forEach((row) => {
      row.classList.remove("is-dragging", "is-drop-target");
    });
  });
}

function registerCostingTableInteractions() {
  if (!costingTableBody) {
    return;
  }

  costingTableBody.addEventListener("input", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    const rowIndex = Number(target.dataset.costingRow);
    const key = target.dataset.costingKey;

    if (Number.isNaN(rowIndex) || !key || !costingRows[rowIndex]) {
      return;
    }

    if (key === "total") {
      return;
    }

    if (key === "subsidiary") {
      target.value = sanitizeFabricDecimal(target.value);
    }

    costingRows[rowIndex][key] = target.value;
    autosizeField(target);
    syncCostingComputedDisplay(rowIndex);
    saveState();
  });

  costingTableBody.addEventListener("change", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLSelectElement)) {
      return;
    }

    const rowIndex = Number(target.dataset.costingRow);
    const key = target.dataset.costingKey;

    if (Number.isNaN(rowIndex) || !key || !costingRows[rowIndex]) {
      return;
    }

    costingRows[rowIndex][key] = target.value;
    autosizeField(target);
    syncCostingComputedDisplay(rowIndex);
    saveState();
  });

  costingTableBody.addEventListener("dragstart", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement) || !target.classList.contains("calculator-drag-handle")) {
      return;
    }

    const row = target.closest("tr");

    if (!(row instanceof HTMLTableRowElement)) {
      return;
    }

    costingDraggingRowIndex = Number(row.dataset.costingRowIndex);
    row.classList.add("is-dragging");

    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", String(costingDraggingRowIndex));
    }
  });

  costingTableBody.addEventListener("dragover", (event) => {
    const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

    if (!(row instanceof HTMLTableRowElement) || costingDraggingRowIndex === null) {
      return;
    }

    event.preventDefault();
    row.classList.add("is-drop-target");
  });

  costingTableBody.addEventListener("dragleave", (event) => {
    const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

    if (row instanceof HTMLTableRowElement) {
      row.classList.remove("is-drop-target");
    }
  });

  costingTableBody.addEventListener("drop", (event) => {
    const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

    if (!(row instanceof HTMLTableRowElement) || costingDraggingRowIndex === null) {
      return;
    }

    event.preventDefault();
    row.classList.remove("is-drop-target");

    const targetRowIndex = Number(row.dataset.costingRowIndex);

    if (Number.isNaN(targetRowIndex)) {
      return;
    }

    moveCostingRow(costingDraggingRowIndex, targetRowIndex);
    costingDraggingRowIndex = null;
    renderCostingTable();
    saveState();
  });

  costingTableBody.addEventListener("dragend", () => {
    costingDraggingRowIndex = null;
    costingTableBody.querySelectorAll("tr").forEach((row) => {
      row.classList.remove("is-dragging", "is-drop-target");
    });
  });
}

function registerFabricTableInteractions(tableBody, tableKey) {
  if (!tableBody) {
    return;
  }

  tableBody.addEventListener("input", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    const rowIndex = Number(target.dataset.fabricRow);
    const key = target.dataset.fabricKey;
    const targetTableKey = target.dataset.fabricTable;
    const rows = getFabricRowsByTable(tableKey);

    if (targetTableKey !== tableKey || Number.isNaN(rowIndex) || !key || !rows[rowIndex]) {
      return;
    }

    if (key === "ydUnitPrice") {
      return;
    }

    if (key === "kgPerYd" || key === "yd" || key === "unitPrice") {
      target.value = sanitizeFabricDecimal(target.value);
    }

    rows[rowIndex][key] = target.value;
    autosizeField(target);
    syncFabricComputedRow(tableKey, rowIndex);

    const computedInput = tableBody.querySelector(
      `[data-fabric-table="${tableKey}"][data-fabric-row="${rowIndex}"][data-fabric-key="ydUnitPrice"]`
    );

    if (computedInput instanceof HTMLInputElement) {
      computedInput.value = rows[rowIndex].ydUnitPrice;
      autosizeField(computedInput);
    }

    renderCostingTable();
    saveState();
  });

  tableBody.addEventListener("dragstart", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement) || !target.classList.contains("calculator-drag-handle")) {
      return;
    }

    const row = target.closest("tr");

    if (!(row instanceof HTMLTableRowElement)) {
      return;
    }

    fabricDraggingTableKey = tableKey;
    fabricDraggingRowIndex = Number(row.dataset.fabricRowIndex);
    row.classList.add("is-dragging");

    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", `${tableKey}:${fabricDraggingRowIndex}`);
    }
  });

  tableBody.addEventListener("dragover", (event) => {
    const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

    if (!(row instanceof HTMLTableRowElement) || fabricDraggingRowIndex === null || fabricDraggingTableKey !== tableKey) {
      return;
    }

    event.preventDefault();
    row.classList.add("is-drop-target");
  });

  tableBody.addEventListener("dragleave", (event) => {
    const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

    if (row instanceof HTMLTableRowElement) {
      row.classList.remove("is-drop-target");
    }
  });

  tableBody.addEventListener("drop", (event) => {
    const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

    if (!(row instanceof HTMLTableRowElement) || fabricDraggingRowIndex === null || fabricDraggingTableKey !== tableKey) {
      return;
    }

    event.preventDefault();
    row.classList.remove("is-drop-target");

    const targetRowIndex = Number(row.dataset.fabricRowIndex);

    if (Number.isNaN(targetRowIndex)) {
      return;
    }

    moveFabricRow(tableKey, fabricDraggingRowIndex, targetRowIndex);
    fabricDraggingTableKey = null;
    fabricDraggingRowIndex = null;
    renderFabricTable(tableKey);
    saveState();
  });

  tableBody.addEventListener("dragend", () => {
    fabricDraggingTableKey = null;
    fabricDraggingRowIndex = null;
    tableBody.querySelectorAll("tr").forEach((row) => {
      row.classList.remove("is-dragging", "is-drop-target");
    });
  });
}

tableBody.addEventListener("input", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLInputElement)) {
    return;
  }

  const rowIndex = Number(target.dataset.rowIndex);
  const columnKey = target.dataset.columnKey;

  if (Number.isNaN(rowIndex) || !columnKey) {
    return;
  }

  if (isRowLocked(rowIndex)) {
    return;
  }

  const column = getColumn(columnKey);

  if (!column) {
    return;
  }

  if (column.format === "currency") {
    const caretAtEnd = target.selectionStart === target.value.length;
    target.value = formatCurrency(target.value);

    if (caretAtEnd) {
      target.setSelectionRange(target.value.length, target.value.length);
    }
  }

  if (column.format === "percent") {
    target.value = sanitizePercent(target.value);
  }

  rowData[rowIndex][columnKey] = target.value;
  updateNegativeState(target);
  updateFilledState(target);

  if (columnKey === "price") {
    recalculateDerivedRow(rowIndex);
  }

  if (columnKey === "retailPrice" && selectedDiscountRate) {
    applyDiscountRateToRow(rowIndex, selectedDiscountRate);
  }

  if (columnKey === "retailPrice" && !selectedDiscountRate) {
    recalculateDerivedRow(rowIndex);
  }

  if (columnKey === "cost") {
    recalculateDerivedRow(rowIndex);
  }

  if (columnKey === "packaging" || columnKey === "delivery") {
    recalculateDerivedRow(rowIndex);
  }

  saveState();
});

tableBody.addEventListener("focusin", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLInputElement)) {
    return;
  }

  applyKoreanInputHints(target);

  if (target.dataset.columnKey === "product") {
    target.inputMode = "text";
    return;
  }

  const column = getColumn(target.dataset.columnKey);

  if (!column || column.format !== "percent") {
    return;
  }

  target.value = sanitizePercent(target.value);
});

tableBody.addEventListener("focusout", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLInputElement)) {
    return;
  }

  const rowIndex = Number(target.dataset.rowIndex);
  const columnKey = target.dataset.columnKey;
  const column = getColumn(columnKey);

  if (Number.isNaN(rowIndex) || !columnKey || !column) {
    return;
  }

  if (isRowLocked(rowIndex)) {
    return;
  }

  if (column.format === "currency") {
    target.value = formatCurrency(target.value);
  }

  if (column.format === "percent") {
    target.value = formatPercent(target.value);
  }

  rowData[rowIndex][columnKey] = target.value;
  updateNegativeState(target);
  updateFilledState(target);

  if (columnKey === "price") {
    recalculateDerivedRow(rowIndex);
  }

  if (columnKey === "retailPrice" && selectedDiscountRate) {
    applyDiscountRateToRow(rowIndex, selectedDiscountRate);
  }

  if (columnKey === "retailPrice" && !selectedDiscountRate) {
    recalculateDerivedRow(rowIndex);
  }

  if (columnKey === "cost") {
    recalculateDerivedRow(rowIndex);
  }

  if (columnKey === "packaging" || columnKey === "delivery") {
    recalculateDerivedRow(rowIndex);
  }

  if (isMarginRowEmpty(rowData[rowIndex])) {
    rowData.splice(rowIndex, 1);
    updateTable();
    return;
  }

  saveState();
});

tableBody.addEventListener("dragstart", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLElement) || !target.classList.contains("row-drag-handle")) {
    return;
  }

  const row = target.closest("tr");

  if (!(row instanceof HTMLTableRowElement)) {
    return;
  }

  draggingRowIndex = Number(row.dataset.rowIndex);
  row.classList.add("is-dragging");

  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", String(draggingRowIndex));
  }
});

tableBody.addEventListener("dragover", (event) => {
  const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

  if (!(row instanceof HTMLTableRowElement) || draggingRowIndex === null) {
    return;
  }

  event.preventDefault();
  row.classList.add("is-drop-target");
});

tableBody.addEventListener("dragleave", (event) => {
  const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

  if (row instanceof HTMLTableRowElement) {
    row.classList.remove("is-drop-target");
  }
});

tableBody.addEventListener("drop", (event) => {
  const row = event.target instanceof HTMLElement ? event.target.closest("tr") : null;

  if (!(row instanceof HTMLTableRowElement) || draggingRowIndex === null) {
    return;
  }

  event.preventDefault();
  row.classList.remove("is-drop-target");

  const targetRowIndex = Number(row.dataset.rowIndex);

  if (Number.isNaN(targetRowIndex)) {
    return;
  }

  moveRow(draggingRowIndex, targetRowIndex);
  draggingRowIndex = null;
  updateTable(currentPage);
  saveState();
});

tableBody.addEventListener("dragend", () => {
  draggingRowIndex = null;
  tableBody.querySelectorAll("tr").forEach((row) => {
    row.classList.remove("is-dragging", "is-drop-target");
  });
});

feeBoardPercentInputs.forEach((input) => {
  input.addEventListener("input", () => {
    input.value = sanitizePercent(input.value);
    updateNegativeState(input);
    recalculateAllDerivedRows();
    updateTable(currentPage);
    renderPlatformButtons();
    saveState();
  });

  input.addEventListener("focusin", () => {
    input.value = sanitizePercent(input.value);
    updateNegativeState(input);
  });

  input.addEventListener("focusout", () => {
    input.value = formatPercent(input.value);
    updateNegativeState(input);
    recalculateAllDerivedRows();
    updateTable(currentPage);
    renderPlatformButtons();
    saveState();
  });
});

feeBoardPlatformInputs.forEach((input) => {
  input.addEventListener("input", () => {
    recalculateAllDerivedRows();
    updateTable(currentPage);
    renderPlatformButtons();
    saveState();
  });
});

calculatorTabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextTab = button.dataset.calculatorTab;

    if (!nextTab || nextTab === currentCalculatorTab) {
      return;
    }

    currentCalculatorTab = nextTab;
    renderCalculatorTabs();
    saveState();
  });
});

orderTabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextTab = button.dataset.orderTab;

    if (!nextTab || nextTab === currentOrderTab) {
      return;
    }

    currentOrderTab = nextTab;
    renderOrderTabs();
    saveState();
  });
});

  if (orderFabricItemSelect instanceof HTMLSelectElement) {
    orderFabricItemSelect.addEventListener("change", () => {
      const nextItem = orderFabricItemSelect.value;

      if (nextItem !== selectedOrderFabricItem) {
        selectedOrderFabricItem = nextItem;
        resetOrderFabricDraftState();
      } else {
        selectedOrderFabricItem = nextItem;
      }

      autosizeField(orderFabricItemSelect);
      renderOrderFabricTable();
      saveState();
    });
  }

if (orderFabricMQtyInput instanceof HTMLInputElement) {
  applyKoreanInputHints(orderFabricMQtyInput);

  orderFabricMQtyInput.addEventListener("input", () => {
    orderFabricQuantities.m = sanitizeOrderQuantity(orderFabricMQtyInput.value);
    orderFabricMQtyInput.value = formatOrderQuantity(orderFabricQuantities.m);
    autosizeField(orderFabricMQtyInput);
    renderOrderFabricTable();
    saveState();
  });
}

[
  [orderFabricBodyNameInput, "bodyFabric"],
  [orderFabricBodyColorInput, "bodyColor"],
  [orderFabricSleeveNameInput, "sleeveFabric"],
  [orderFabricSleeveColorInput, "sleeveColor"],
  [orderFabricRibNameInput, "ribFabric"],
  [orderFabricRibColorInput, "ribColor"]
].forEach(([input, key]) => {
  if (!(input instanceof HTMLInputElement)) {
    return;
  }

  applyKoreanInputHints(input);

  input.addEventListener("input", () => {
    orderFabricMeta[key] = input.value;
    saveState();
  });
});

if (orderFabricSavePage3Button instanceof HTMLButtonElement) {
  orderFabricSavePage3Button.addEventListener("click", () => {
    const rowsToSave = getCurrentOrderRequestSaveRows();

    if (!rowsToSave.length) {
      return;
    }

    orderRequestHistory.push(cloneOrderRequestRows(orderRequestRows));
    const nextRows = cloneOrderRequestRows(orderRequestRows);

    rowsToSave.forEach((rowToSave) => {
      const emptyRowIndex = nextRows.findIndex((row) => isOrderRequestRowEmpty(row));

      if (emptyRowIndex >= 0) {
        nextRows[emptyRowIndex] = createOrderRequestRowData({
          ...rowToSave,
          shippingAddress: nextRows[emptyRowIndex].shippingAddress,
          shippingPhone: nextRows[emptyRowIndex].shippingPhone
        });
        return;
      }

      nextRows.push(createOrderRequestRowData(rowToSave));
    });

    orderRequestRows = normalizeOrderRequestRows(nextRows);
    renderOrderRequestSheet();
    saveState();
  });
}

if (orderFabricUndoPage3Button instanceof HTMLButtonElement) {
  orderFabricUndoPage3Button.addEventListener("click", () => {
    if (!orderRequestHistory.length) {
      return;
    }

    const previousRows = orderRequestHistory.pop();
    orderRequestRows = Array.isArray(previousRows) ? normalizeOrderRequestRows(previousRows) : [];
    renderOrderRequestSheet();
    saveState();
  });
}

if (orderRequestVendorInput instanceof HTMLInputElement) {
  applyKoreanInputHints(orderRequestVendorInput);

  orderRequestVendorInput.addEventListener("input", () => {
    orderRequestVendor = orderRequestVendorInput.value;
    renderOrderRequestSheet();
    saveState();
  });
}

if (orderRequestPresetYoungjinButton instanceof HTMLButtonElement) {
  orderRequestPresetYoungjinButton.addEventListener("click", () => {
    const nextRows = cloneOrderRequestRows(orderRequestRows);
    const shippingAddress = "서울특별시 성북구 장위로 163 태영빌딩 지층";
    const shippingPhone = "010-4699-3665";

    nextRows.forEach((row) => {
      if (!isOrderRequestMaterialRowFilled(row)) {
        return;
      }

      row.shippingAddress = shippingAddress;
      row.shippingPhone = shippingPhone;
    });

    orderRequestRows = normalizeOrderRequestRows(nextRows);
    renderOrderRequestSheet();
    saveState();
  });
}

if (orderRequestResetButton instanceof HTMLButtonElement) {
  orderRequestResetButton.addEventListener("click", () => {
    orderRequestRows = [];
    orderRequestHistory = [];
    renderOrderRequestSheet();
    saveState();
  });
}

if (orderSheetSaveButton instanceof HTMLButtonElement) {
  orderSheetSaveButton.addEventListener("click", async () => {
    if (!orderRequestRows.some((row) => isOrderRequestMaterialRowFilled(row))) {
      window.alert("저장할 발주서 내용이 없습니다.");
      return;
    }

    orderSheetSaveButton.disabled = true;

    try {
      const imageDataUrl = await captureElementAsJpegDataUrl(orderRequestPaper);
      const snapshot = {
        id: `order-sheet-snapshot-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: createOrderSheetSnapshotName(),
        createdAt: getSnapshotTimestamp(),
        imageDataUrl
      };

      savedOrderSheetSnapshots.unshift(snapshot);
      currentOrderSheetSnapshotId = null;
      renderOrderSheetSnapshotList();
      renderOrderSheetSnapshotPreview();
      saveState();
    } catch (error) {
      console.error(error);
      window.alert("발주서 저장 중 문제가 발생했습니다.");
    } finally {
      orderSheetSaveButton.disabled = false;
    }
  });
}

Object.entries(orderCompanyInputs).forEach(([key, input]) => {
  if (!(input instanceof HTMLInputElement)) {
    return;
  }

  applyKoreanInputHints(input);

  input.addEventListener("input", () => {
    orderCompanyInfo[key] = input.value;
    saveState();
  });
});

if (orderRequestTableBody instanceof HTMLElement) {
  orderRequestTableBody.addEventListener("input", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    const rowIndex = Number(target.dataset.orderRequestRow);
    const key = target.dataset.orderRequestKey;
    const span = Math.max(1, Number(target.dataset.orderRequestSpan) || 1);

    if (
      Number.isNaN(rowIndex)
      || !["fabricName", "color", "yd", "shippingAddress", "shippingPhone"].includes(key)
    ) {
      return;
    }

    while (orderRequestRows.length <= rowIndex + span - 1) {
      orderRequestRows.push(createOrderRequestRowData());
    }

    if (key === "fabricName" || key === "color" || key === "yd") {
      orderRequestRows[rowIndex][key] = target.value;
      saveState();
      return;
    }

    for (let index = rowIndex; index < rowIndex + span; index += 1) {
      orderRequestRows[index][key] = target.value;
    }

    const selectionStart = typeof target.selectionStart === "number" ? target.selectionStart : target.value.length;
    const selectionEnd = typeof target.selectionEnd === "number" ? target.selectionEnd : target.value.length;

    renderOrderRequestSheet();

    const nextTarget = orderRequestTableBody.querySelector(
      `input[data-order-request-row="${rowIndex}"][data-order-request-key="${key}"]`
    );

    if (nextTarget instanceof HTMLInputElement) {
      nextTarget.focus();
      nextTarget.setSelectionRange(selectionStart, selectionEnd);
    }

    saveState();
  });
}

if (orderFabricLQtyInput instanceof HTMLInputElement) {
  applyKoreanInputHints(orderFabricLQtyInput);

  orderFabricLQtyInput.addEventListener("input", () => {
    orderFabricQuantities.l = sanitizeOrderQuantity(orderFabricLQtyInput.value);
    orderFabricLQtyInput.value = formatOrderQuantity(orderFabricQuantities.l);
    autosizeField(orderFabricLQtyInput);
    renderOrderFabricTable();
    saveState();
  });
}

fabricSubtabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextSubtab = button.dataset.fabricSubtab;

    if (!nextSubtab || nextSubtab === currentFabricSubtab) {
      return;
    }

    currentFabricSubtab = nextSubtab;
    renderFabricSubtabs();
    saveState();
  });
});

if (fabricAddRowButton) {
  fabricAddRowButton.addEventListener("click", () => {
    fabricRows.push(createFabricRowData());
    renderFabricTable("body");
    saveState();
  });
}

if (ribAddRowButton) {
  ribAddRowButton.addEventListener("click", () => {
    ribRows.push(createFabricRowData());
    renderFabricTable("rib");
    saveState();
  });
}

if (sewingAddRowButton) {
  sewingAddRowButton.addEventListener("click", () => {
    sewingRows.push(createSewingRowData());
    renderSewingTable();
    saveState();
  });
}

if (printingAddRowButton) {
  printingAddRowButton.addEventListener("click", () => {
    printingRows.push(createPrintingRowData());
    renderPrintingTable();
    saveState();
  });
}

if (costingAddRowButton) {
  costingAddRowButton.addEventListener("click", () => {
    costingRows.push(createCostingRowData());
    renderCostingTable();
    saveState();
  });
}

if (marginAddRowButton) {
  marginAddRowButton.addEventListener("click", () => {
    rowData.push(createMarginRowData());
    updateTable({ row: rowData.length - 1, col: 0 });
  });
}

registerFabricTableInteractions(fabricTableBody, "body");
registerFabricTableInteractions(ribTableBody, "rib");
registerSewingTableInteractions();
registerPrintingTableInteractions();
registerCostingTableInteractions();

if (appPagePrev) {
  appPagePrev.addEventListener("click", () => {
    setAppPage(currentAppPage - 1);
  });
}

if (appPageNext) {
  appPageNext.addEventListener("click", () => {
    setAppPage(currentAppPage + 1);
  });
}

if (marginSnapshotSaveButton) {
  marginSnapshotSaveButton.addEventListener("click", () => {
    const snapshot = createMarginSnapshot();

    if (!snapshot) {
      window.alert("저장할 표 내용이 없습니다.");
      return;
    }

    savedMarginSnapshots.unshift(snapshot);
    currentSnapshotId = snapshot.id;
    renderSnapshotModal();
    saveState();
  });
}

if (savedSheetsOpenButton) {
  savedSheetsOpenButton.addEventListener("click", () => {
    openSnapshotModal();
  });
}

if (snapshotModalCloseButton) {
  snapshotModalCloseButton.addEventListener("click", () => {
    closeSnapshotModal();
  });
}

snapshotModalCloseTargets.forEach((target) => {
  target.addEventListener("click", () => {
    closeSnapshotModal();
  });
});

window.addEventListener("popstate", (event) => {
  const nextPage = event.state?.appPage;

  if (!Number.isInteger(nextPage) || nextPage < 1 || nextPage > totalAppPages || nextPage === currentAppPage) {
    return;
  }

  currentAppPage = nextPage;
  renderAppPages();
  saveState();
  window.scrollTo({ top: 0, behavior: "auto" });
});

document.addEventListener("keydown", handleSpreadsheetNavigation);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && snapshotModal && !snapshotModal.hidden) {
    closeSnapshotModal();
  }
});

assignFeeBoardNavigation();
loadState();
recalculateAllDerivedRows();
renderAppPages();
renderSavedSheetsLaunchButton();
renderSnapshotModal();
renderCalculatorTabs();
renderOrderTabs();
renderOrderSheetSnapshotList();
renderOrderSheetSnapshotPreview();
renderFabricSubtabs();
renderAllFabricTables();
renderSewingTable();
renderPrintingTable();
renderCostingTable();
renderPlatformButtons();
renderDiscountButtons();
renderIncomeTaxButtons();
renderColumnToggles();
updateTable(currentPage);
syncAppPageHistory("replace");
