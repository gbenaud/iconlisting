/* 'This file is part of MediaMonkey licensed for use under the Ventis Media End User License Agreement, and for the creation of derivative works under the less restrictive Ventis Limited Reciprocal License. See: https://www.mediamonkey.com/sw/mmw/5/Ventis_limited_reciprocal_license.txt' */

// this registers my custom sheet in Options:

/*
optionPanels.pnl_myCustomSheet = { // pnl_myCustomSheet needs to be unique in order to not interfere with other addons !
    name: 'My custom sheet'  
};
*/

// and this is how to register it sub to 'General' :  pnl_General,  pnl_Player, pnl_Layouts, pnl_Library, pnl_Addons

optionPanels.pnl_Layouts.subPanels.pnl_IconSheet = { // pnl_myCustomSheet needs to be unique in order to not interfere with other addons !
    name: 'Icons',
    //order: 35
};