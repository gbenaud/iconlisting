************************************************************************************************
Info : 
************************************************************************************************
Icons Listing and Manage for MediaMonkey 

Version: 1.0.0 
Author : "GB63" - Gilles Benaud -
Created: june and jully 2022
License: Creative Commons BY SA 

This addon list icons used by  MediaMonkey. 
You can also manage icons : display, copy , launch program edition.

Works with: Media Monkey 5.0.4 

I'am an old school programmer (jurassic period) working usually on mainframe 
(it's heavy, old, outdated, but only an asteroid can destroy it !).

Also this code in javascript can spit out miserably !

## Installation
---------------
Download the latest release from the releases section and double click the downloaded mmip file. 
A MediaMonkey dialog will automatically pop up, prompting you to confirm the installation.

Choose the folder where are Inkscape executable file 
(by default : C:\Program Files\Inkscape\bin\inkscape.exe)
May be you can choose an other editor !

## Utilisation
---------------
Open the options menu and navigate to the new Layout > Icons section. 
Select the icons path to list :
- Default icons : C:\Program Files (x86)\MediaMonkey 5\skin\icon
- Skin icons    : C:\Program Files (x86)\MediaMonkey 5\Skins\<SkinActiv>\skin\icon
- Custom icons  : choose the folder
Select if you want see also Subdirectories (Display folder content recursively)

The Icons (extension .svg) are displayed in the grid.
You can : 
	 _ Double click to see greater 
	 _ Use Copy button to copy to current skin
	 _ Use Explorer button to open directory 
     _ Use Inkscape button to modify icons

I put a link to 'https://iconmonstr.com/'  
   TODO : add link with the logo ; add other links (flaticon,...)

************************************************************************************************
Change : 
************************************************************************************************
version 1.0.0 +1   11/07/2022
- The MMIP is packaged improperly.
- In dlgOptions_add.js, there's a typo: the panel is labeled "Icones" instead of "Icons".
- Add control when Activ Skin is zipped (ex: C:\Program Files (x86)\MediaMonkey 5\skins\Skinzipped.zip) 
  because addon don't work completely with ! 
------------------------------------------------------------------------------------------------
version 1.1.0    22/12/2026
- clean code