//@ts-check
import sql from "mssql";
import { ketNoiDB } from "./db.js";

/**
 * @typedef {import('./validateWorkout.js').BuoiTapInput} BuoiTapInPut
 */

/**
 * @param {BuoiTapInPut} data
 * @returns {Promise<number>}
 */

export async function themBuoiTap(data) {
  const pool = await ketNoiDB();

  const ketQuaBuoi = await pool
    .request()
    .input("ngayTap", sql.VarChar(20), data.ngayTap.trim())
    .input("buoi", sql.NVarChar(20), data.buoi)
    .input(
      "tenBuoi",
      sql.NVarChar(200),
      data.tenBuoi ? data.tenBuoi.trim() : null,
    )
    .input("thoiLuongPhut", sql.Int, data.thoiLuongPhut)
    .input("trangThai", sql.NVarChar(20), data.trangThai).query(`
        INSERT INTO BuoiTap (NgayTap, Buoi, TenBuoi, ThoiLuongPhut, TrangThai)
        OUTPUT INSERTED.MaBuoi
        VALUES (@ngayTap, @buoi, @tenBuoi, @thoiLuongPhut, @trangThai)    
    `);

  const maBuoiMoi = ketQuaBuoi.recordset[0].MaBuoi;

  for (const bai of data.baiTap) {
    await pool
      .request()
      .input("maBuoi", sql.Int, maBuoiMoi)
      .input("tenBaiTap", sql.NVarChar(200), bai.tenBaiTap.trim())
      .input("soSet", sql.Int, bai.soSet)
      .input("soRep", sql.Int, bai.soRep)
      .input("mucTaKg", sql.Float, bai.mucTaKg).query(`
            INSERT INTO BaiTap(MaBuoi, TenBaiTap, SoSet, SoRep, MucTaKg)
            VALUES (@maBuoi, @tenBaiTap, @soSet, @soRep, @mucTaKg)
        `);
  }

  return maBuoiMoi;
}

/**
 * @typedef {Object} BaiTapItem
 * @property {number} maBaiTap
 * @property {number} maBuoi
 * @property {string} tenBaiTap
 * @property {number} soSet
 * @property {number} soRep
 * @property {number} mucTaKg
 */

/**
 * @typedef {Object} BuoiTapDayDu
 * @property {number} maBuoi
 * @property {Date} ngayTap
 * @property {string} buoi
 * @property {string | null} tenBuoi
 * @property {number} thoiLuongPhut
 * @property {string} trangThai
 * @property {BaiTapItem[]} baiTap
 */

/**
 * @returns {Promise<BuoiTapDayDu[]>}
 */
export async function layDanhSachBuoiTap() {
  const pool = await ketNoiDB();

  const ketQuaBuoiTap = await pool.request().query(`
        SELECT MaBuoi AS maBuoi, NgayTap AS ngayTap, Buoi AS buoi,TenBuoi AS tenBuoi, ThoiLuongPhut AS thoiLuongPhut, TrangThai AS trangThai
        FROM dbo.BuoiTap
        ORDER BY NgayTap DESC, MaBuoi DESC
        `);

  const ketQuaBaiTap = await pool.request().query(`
        SELECT MaBaiTap AS maBaiTap, MaBuoi AS maBuoi, TenBaiTap AS tenBaiTap, SoSet AS soSet, SoRep AS soRep, MucTaKg AS mucTaKg
        FROM dbo.BaiTap
        ORDER BY MaBaiTap ASC
        `);

  /** @type {Map<number, BuoiTapDayDu>} */
  const banDoBuoiTap = new Map();

  for (const buoi of ketQuaBuoiTap.recordset) {
    banDoBuoiTap.set(buoi.maBuoi, {
      ...buoi,
      baiTap: [],
    });
  }

  for (const bai of ketQuaBaiTap.recordset) {
    const buoiTuongUng = banDoBuoiTap.get(bai.maBuoi);
    if (buoiTuongUng) {
      buoiTuongUng.baiTap.push(bai);
    }
  }

  return Array.from(banDoBuoiTap.values());
}
