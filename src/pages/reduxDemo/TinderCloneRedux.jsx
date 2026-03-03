import { random } from 'lodash';
import React, { use } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { number } from 'yup';

const TinderCloneRedux = () => {

    const {TinderImgReducer} = useSelector(rootState => rootState);

 const dispatch = useDispatch();

    let number = Math.floor(Math.random() * 99) + 1;  //Trả từ 0 đến 98 => + 1
        
    const TinderChange = (number) => { 
        const action = {
            type: 'CHANGE_TINDER_PEOPLE',
            payload: number
        }
        dispatch(action);

    }
  return (
    <div className="container">
         <h1>Tinder app</h1>
            <div className='card w-25 '>
                <div className='card-header bg-danger fs-3 fw-bold text-white'>Tinder app</div>
                <img src={TinderImgReducer} alt='...' />
                <div className='card-body'>
                    <h1>Name</h1>
                    <p>Lorem ipsum dolor sit amet.</p>
                    <p className='card-text'>Age: 20</p>
                </div>
                <div className='card-footer d-flex justify-content-between'>
                    <button className='btn btn-outline-dark' onClick={(e) => {
                        TinderChange(number);
                    }}>Dislike</button>
                    <button className='btn btn-outline-danger' onClick={(e) => {
                        TinderChange(number);
                    }}>Like</button>
                </div>
            </div>
    </div>
  )
}

export default TinderCloneRedux