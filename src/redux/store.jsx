import { configureStore } from '@reduxjs/toolkit';
import { numberReducer } from './reducers/numberReducer';
import { imgCarReducer } from './reducers/imgCarReducer';
import { numberPeopleReducer } from './reducers/numberPeopleReducer';
import { phoneDetailReducers } from './reducers/phoneDetailReducers';
import  BTGioHangReducer  from './reducers/BTGioHangReducers';
// import BTSucXacReducer from './reducers/BTSucXacReducer'
/*
    reducer: là hàm trả về state, khi state thay đổi thì component nào follow từ state sẽ tự động chạy lại (render lại). Hàm này sẽ được kích hoạt khi ứng dụng khởi tạo và mỗi lần gửi dữ liệu lên
*/


const phoneDetailDefault = { "maSP": 3, "tenSP": "Iphone XS Max", "manHinh": "OLED, 6.5, 1242 x 2688 Pixels", "heDieuHanh": "iOS 12", "cameraSau": "Chính 12 MP & Phụ 12 MP", "cameraTruoc": "7 MP", "ram": "4 GB", "rom": "64 GB", "giaBan": 27000000, "hinhAnh": "./img/applephone.jpg" }



export const store = configureStore({
    reducer: {
        //Nơi chứa toàn bộ state của ứng dụng
        numberReducer: numberReducer,
        abcReducer: (state = 'string', action) => {
            console.log('abcReducer', action)

            return state
        },
        imgCarReducer: imgCarReducer,

        TinderImgReducer:  numberPeopleReducer,
        phoneDetailReducer: phoneDetailReducers,

        BTGioHangReducer,
        // BTSucXacReducer: BTSucXacReducer//ob literal,
        





    }

})   