const VI_NUMBER_FORMAT = "#.###";
const VI_CURRENCY = "VND";
const VI_DATE_FORMAT = "dd-mm-yyyy";

const VI_LABELS: Record<string, string> = {
    "This Week": "Tuần này",
    "This Month": "Tháng này",
    "This Quarter": "Quý này",
    "This Year": "Năm nay",
    "Last Week": "Tuần trước",
    "Last Month": "Tháng trước",
    "Last Quarter": "Quý trước",
    "Last Year": "Năm ngoái",
    "Date Range": "Khoảng thời gian",
    "This Fiscal Year": "Năm tài chính này",
    "Last Fiscal Year": "Năm tài chính trước",
    "Q1": "Quý 1",
    "Q2": "Quý 2",
    "Q3": "Quý 3",
    "Q4": "Quý 4",
    "VND": "₫",
};

export const applyVietnameseFormatting = () => {
    // @ts-expect-error - frappe boot is set before this runs
    const boot = window.frappe?.boot;
    if (!boot) return;

    boot.sysdefaults = {
        ...boot.sysdefaults,
        number_format: VI_NUMBER_FORMAT,
        currency: VI_CURRENCY,
        currency_precision: 0,
        date_format: VI_DATE_FORMAT,
    };

    if (boot.user?.defaults) {
        boot.user.defaults.date_format = VI_DATE_FORMAT;
    }

    // Make sure the Vietnamese labels resolve even when the server has no translations loaded.
    if (!boot.__messages) boot.__messages = {};
    for (const [key, label] of Object.entries(VI_LABELS)) {
        if (!boot.__messages[key]) boot.__messages[key] = label;
    }
    if (window.frappe && window.frappe._messages) {
        for (const [key, label] of Object.entries(VI_LABELS)) {
            if (!window.frappe._messages[key]) window.frappe._messages[key] = label;
        }
    }
};
