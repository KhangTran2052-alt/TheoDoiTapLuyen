//@ts-check

/**
 *  @typedef {Object} BaiTapInput
 * @property {string} tenBaiTap
 * @property {number} soSet
 * @property {number} soRep
 * @property {number} mucTaKg
 */

/**
 * @typedef {Object} BuoiTapInput
 * @property {string} ngayTap
 * @property {string} buoi
 * @property {string} [tenBuoi]
 * @property {number} thoiLuongPhut
 * @property {string} trangThai
 * @property {BaiTapInput[]} baiTap
 */

/**
 * Kiem tra du lieu dau vao cua buoi tap.
 * @param {BuoiTapInput} data
 * @returns {string | null}
 */
export function validateBuoiTap(data) {
  if (!data || typeof data !== "object") {
    return " Du lieu gui len phai la doi tuong hop le!";
  }

  if (typeof data.ngayTap !== "string" || data.ngayTap.trim() === "") {
    return "Ngay tap khong duoc rong!";
  }

  if (data.trangThai !== "co_tap" && data.trangThai !== "khong_tap") {
    return "Trang thai phai co hoac khong";
  }

  if (!Array.isArray(data.baiTap)) {
    return "Danh sach bai tap phai la mot mang";
  }

  if (data.trangThai === "co_tap" && data.baiTap.length === 0) {
    return 'Khi chon "co_tap" thi phai co it nhat 1 bai tap.';
  }

  if (data.trangThai === "khong_tap" && data.baiTap.length > 0) {
    return 'Khi chon "khong_tap" thi danh sach bai tap phai de trong.';
  }
  if (
    data.buoi !== "sang" &&
    data.buoi !== "trua" &&
    data.buoi !== "chieu" &&
    data.buoi !== "toi"
  ) {
    return "Buoi phai la sang hoac trua hoac chieu hoac toi";
  }
  if (
    typeof data.thoiLuongPhut !== "number" ||
    Number.isNaN(data.thoiLuongPhut)
  ) {
    return "Thoi luong phut phai la so";
  }
  if (data.thoiLuongPhut <= 0) {
    return "Thoi luong phai lon hon khong!";
  }
  for (let i = 0; i < data.baiTap.length; i++) {
    const bai = data.baiTap[i];
    // TODO: Ban tu viet them dieu kien kiem tra cho tung "bai" tai day
    if (!bai || typeof bai !== "object") {
      return "Bai tap ph dung kieu";
    }

    if (
      typeof bai.tenBaiTap !== "string" ||
      bai.tenBaiTap.trim() === "" ||
      bai.tenBaiTap.trim().length > 200
    ) {
      return "Ten bai tap khong duoc rong va khong qua 200 ky tu";
    }

    if (!Number.isInteger(bai.soSet) || bai.soSet <= 0) {
      return "So set phai la so nguyen lon hon khong";
    }

    if (!Number.isInteger(bai.soRep) || bai.soRep <= 0) {
      return "So rep phai la so nguyen lon hon khong";
    }

    if (
      typeof bai.mucTaKg !== "number" ||
      bai.mucTaKg <= 0 ||
      Number.isNaN(bai.mucTaKg)
    ) {
      return "muc ta la so va lon hon 0";
    }
  }

  return null;
}
