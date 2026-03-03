import React from 'react'

import { DanhSachSanPhamRedux } from './DanhSachSanPhamRedux'
import GioHangRedux from './GioHangRedux'

export const BaitapGioHangRedux = () => {
    return (
        <div className="container">
            <h3 className='text-center'>Bai tap gio hang</h3>
            <GioHangRedux />
            <DanhSachSanPhamRedux />
        </div>
    )
}
export default BaitapGioHangRedux