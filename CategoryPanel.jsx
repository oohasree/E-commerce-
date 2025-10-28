import React,{useEffect, useState}  from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import { FaRegSquarePlus } from "react-icons/fa6";
import {  IoCloseSharp } from "react-icons/io5";


 const CategoryPanel = (props) => {
  
  const tooggleDrawer = (newOpen) => () => {

  
   props.setIsOpenCatPanel(newOpen)
  };

const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation"  >
     <h3 className="p-3 text-[16px] font-[400] flex items-center justify-between">Shop By Categories <IoCloseSharp onClick= {tooggleDrawer(false)} className='cursor-pointer text-[20px]'/>
</h3>
<div className="scroll">
  <ul className="w-full">
    <li className="list-none flex items-center relative">
      <button className='w-full !text-left !justify-start !px-3 !text-[rgba(0,0,0,0.8)]'>Fashion</button>
      <FaRegSquarePlus className="absolute top-[5px] right-[15px]"/>

      </li>

  </ul>
</div>
      
    </Box>
  );

  return (
   <> 
      <Drawer open={props.isOpenCatPanel} onClose={tooggleDrawer(false)}>
        {DrawerList}
      </Drawer>
      
   </> 
  )
}
export default CategoryPanel;