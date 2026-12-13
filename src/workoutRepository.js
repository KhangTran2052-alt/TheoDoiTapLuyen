//@ts-check
import sql from 'mssql';
import { ketNoiDB } from './db.js';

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
    .input('ngayTap',sql.VarChar(20), data.ngayTap.trim())
    .input('buoi', sql.NVarChar(20), data.buoi)
    .input('tenBuoi', sql.NVarChar(200), data.tenBuoi ? data.tenBuoi.trim() : null)
    .input('thoiLuongPhut', sql.Int, data.thoiLuongPhut)
    .input('trangThai', sql.NVarChar(20), data.trangThai)
    .query(`
        INSERT INTO BuoiTap (NgayTap, Buoi, TenBuoi, ThoiLuongPhut, TrangThai)
        OUTPUT INSERTED.MaBuoi
        VALUES (@ngayTap, @buoi, @tenBuoi, @thoiLuongPhut, @trangThai)    
    `);

    const maBuoiMoi = ketQuaBuoi.recordset[0].MaBuoi;

    for(const bai of data.baiTap){
        await pool
        .request()
        .input('maBuoi', sql.Int, maBuoiMoi)
        .input('tenBaiTap', sql.NVarChar(200), bai.tenBaiTap.trim())
        .input('soSet', sql.Int, bai.soSet)
        .input('soRep', sql.Int, bai.soRep)
        .input('mucTaKg', sql.Float, bai.mucTaKg)
        .query(`
            INSERT INTO BaiTap(MaBuoi, TenBaiTap, SoSet, SoRep, MucTaKg)
            VALUES (@maBuoi, @tenBaiTap, @soSet, @soRep, @mucTaKg)
        `);
    }

    return maBuoiMoi;
}