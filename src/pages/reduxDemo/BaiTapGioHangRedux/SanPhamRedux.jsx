import React from 'react'
import { useDispatch } from 'react-redux';
import { themGioHangAction } from '../../../redux/reducers/BTGioHangReducers';

const SanPhamRedux = (props) => {




  const{dataSP} = props;



  const dispatch = useDispatch();


  return (
    <div className='card'>
        <img src={dataSP.hinhAnh} alt='...' />
        <div className='card-body'>
            <h3 className='card-title'>{dataSP.tenSP}</h3>
           <p className='card-text'>{dataSP.giaBan.toLocaleString()}</p>
            <button className='btn btn-dark' onClick={(e) => {
              // // B1: Tạo action 
              // const action = {
              //   type: "BTGioHangReducer/themGioHangAction",
              //   payload: dataSP
              // }

              // Cach 2: 
              const action = themGioHangAction(dataSP);   
              // B2: dispatch action lên store 
              dispatch(action);
            }}>Thêm giỏ hàng <i class="fa fa-cart-plus"></i> </button>
        </div>
    </div>
  )
}

export default SanPhamRedux