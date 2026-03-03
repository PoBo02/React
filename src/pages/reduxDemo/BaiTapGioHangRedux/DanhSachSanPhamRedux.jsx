import React from 'react'

import { useSelector } from 'react-redux';
import SanPhamRedux from './SanPhamRedux';






export const DanhSachSanPhamRedux = () => {

  const {mangSanPham} = useSelector (state => state.BTGioHangReducer);
  
  
  
  return (
     <div>
            <h3>Danh sách sản phẩm</h3>
            <div className='row'>
                {mangSanPham.map((sanPham, index) => {
                    return <div className='col-md-4' key={index}>
                        <SanPhamRedux dataSP= {sanPham}/>
                    </div>
                })}

            </div>
        </div>
  )
}
