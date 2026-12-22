/*Icons Listing and Manage for MediaMonkey (c) by Gilles Benaud

License: Creative Commons BY SA 4.0 International

https://www.mediamonkey.com/forum/viewtopic.php?p=476498&hilit=license#p476498  <= about license


Write by GB63 
Version: 1.0.0
Created: june /2022
License: Creative Commons BY SA 
Works with: Media Monkey 5.0.4


Changes:
*/

// alimenter la liste
function getSVGlist(path) {
    if (!path) return;

    var folder = app.filesystem.getFolderFromString(path, true /* temporary */ ); //  Returns: SharedFolder

	var pathSeparator = app.filesystem.getPathSeparator();   // (different Windows or Linux)

	// I Debug script with adding this code (exemple see value of path) : 
 	//  messageDlg(_(`Debug Data : ${path} << . Verifier.`), 'Error', ['btnOK'], {defaultButton: 'btnOK'}, undefined);	
	// je n'ai pas compris comment debogguer avec le code :   ODS(' TOTAL count: ' + content.count);  !
 
	// recupère le choix de voir les sous-repertoires
    var recurs = false;
    recurs = qid('chbIconCheckbox').controlClass.checked;
	
	//  https://www.ventismedia.com/mantis/view.php?id=19093 
	//     Added in 5.0.4.2650
	//  récupère la liste des fichiers  puis filtrés par svg
	var list =  folder.getFileList( recurs ).filterByInfix('.svg');
   
 
	// lecture de la liste : 
	list.whenLoaded().then(() => { 
		qid('nbreIcon').controlClass.value = list.count;
		// messageDlg(_(`Debug Data : ${path} nbre= ${list.count} Verifier.`),  'Error', ['btnOK'], {defaultButton: 'btnOK'},  undefined);		 

		// lock for read list 
		list.locked(() => {
  
		// use for nothing ! not need today !
  
		var retval = new Array();    
		//   var retList = app.utils.createSharedList();
		
		for (var i = 0; i < list.count; i++) {
	 		       var track = list.getValue(i);  //repertoire/fname.svg
				   var fname = track.split('\\').pop(); //   fname.svg
				   var ficon = fname.split('.')[0];   //fname
				   var fext = fname.split('.')[1]; // .svg
			           //
                   retval.push({
									retname: fname,
									reticon: ficon
							  });   //end push

                  };			// end for		
		});  // end locked
	});  //end when load
					 
    return list;
};


function choix1Controles() {
  // maj des controles quand on a fait le choix 1 : icones par defaut (MM5)
	qid('edtIconDir').controlClass.disabled = true;   // chemin des icones desactivé
    qid('btnIconDir').controlClass.disabled = true;  // bouton Parcourir  desactivé
	qid('btnIconEdit').controlClass.disabled = true; // bouton Inkscape   desactivé = icones defaut non editables
  //qid('btnIconDir').setAttribute('data-disabled', '1'); marche sur classe = button
    qid('btnIconCopy').controlClass.disabled = false;  // bouton Copy to skin activé
    skinzipControles()
};

function choix2Controles() {
  // maj des controles quand on a fait le choix 2 : skin icon
	qid('edtIconDir').controlClass.disabled = true;  // chemin des icones desactivé
    qid('btnIconDir').controlClass.disabled = true;  // bouton Parcourir  desactivé
	qid('btnIconEdit').controlClass.disabled = false; // bouton Inkscape actif : icones editables
    qid('btnIconCopy').controlClass.disabled = true;  // bouton Copy to skin desactivé
    skinzipControles()
};

function choix3Controles() {
  // maj des controles quand on a fait le choix 3 : perso icon

	qid('edtIconDir').controlClass.disabled = false;  // chemin des icones activé
    qid('btnIconDir').controlClass.disabled = false;  // bouton Parcourir  activé
	qid('btnIconEdit').controlClass.disabled = false; // bouton Inkscape actif : icones editables
    qid('btnIconCopy').controlClass.disabled = false;  // bouton Copy to skin activé
    skinzipControles()
};

function skinzipControles() {
  // maj des controles quand on est sur une skin zippée

   SkinAktivPath = (app.currentSkin().path);
   var isZipped = SkinAktivPath.lastIndexOf('.zip'); 
   if (isZipped > 0) { 
		qid('btnIconCopy').controlClass.disabled = true;  // bouton Copy to skin desactivé
		qid('rbSkinIcons').controlClass.disabled = true;  // choix 2 desactivé 
	};
};

function chargerGridView(path,debug) {
  // charger la GridView quand on change le choix  
  
	// messageDlg(_(` chargerGridView ${path} -- ${debug}} . Verifier.`), 'Error', ['btnOK'], {defaultButton: 'btnOK'}, undefined);		
   
	var LV = qid('lvIconsList');
    LV.controlClass.showHeader = true;
    LV.controlClass.isSortable = false;
    LV.controlClass.multiselect = false;  // gestion trop complexe du multi-select + buttons 
    LV.controlClass.disabledClearingSelection = true;
 
    var columns = new Array();

	// ecriture des colonnes de la liste
	// essayer avec : div.innerText - div.textContent - div.innerHTML
	// colonne directory/nom.svg
    columns.push({
        order: 0,
        width: 120,
        title: _('Location')+' / '+_('Name'),
        bindData: function (div, item, index) {
            div.innerText = item;
        }
    });
	
	//colonne de l'icone
	columns.push({
        order: 1,
        width: 20,
        title: _('View'),
        bindData: function (div, item, index) {
			 var myimg = '<img src="file:///' + item + '" alt="icon" width="25" height="25">';
			div.innerHTML = myimg;
			
        }
    });

// exemple colonnes avec des Checkbox : 
// exple C:\Program Files (x86)\MediaMonkey 5\dialogs\dlgOptions\pnl_Hotkeys.js
/*
    columns.push({
        order: 2,
        width: 10,
        title: _('Copy'),
        setupCell: GridView.prototype.cellSetups.setupCheckbox,
        bindData: function (div, item, index) {
            div.check.controlClass.checked = false; //item
            div.check.controlClass.itemIndex = index;
        }
    });	  
*/
/*	columns.push({
        order: 3,
        width: 20,
        setupCell: GridView.prototype.cellSetups.setupRadio,
        bindData: GridView.prototype.defaultBinds.bindCheckboxCell
    });	
*/

   LV.controlClass.setColumns(columns);				// ecris les colonnes
   LV.controlClass.dataSource = getSVGlist(path);  	// recup les données a lister
   LV.controlClass.setFocusedAndSelectedIndex(0);  	// selectionne la 1ere ligne


};

// -----------------------------------------------------------------------
// AU CHARGEMENT DE LA PAGE
// -----------------------------------------------------------------------
optionPanels.pnl_Layouts.subPanels.pnl_IconSheet.load = function (sett) {
    this.state = app.getValue('_optionsIconScript', {
        checkboxChecked: false,
		IconDir : 'C:\\Program Files (x86)\\MediaMonkey 5\\skin\\icon',
		SkinIcons:   false,
		CustomIcons: false
    });
    //var editBtn = qid('btnIconEdit');
    //var exploreBtn = qid('btnIconExplore');
    //var downloadLnk = qid('aDownloadMoreIcons');
	var LV = qid('lvIconsList');
	var pathSeparator = app.filesystem.getPathSeparator();
	
	qid('nbreIcon').controlClass.disabled = true;	
	qid('nbreIcon').controlClass.value = '0';

	//  repertoire icones par defaut : 
	// var dirMM5 = app.filesystem.getDataFolder();  // NON ! return C:\\users\<user>\AppData\Roaming\MediaMonkey 5

	let SkinAktivId = "";
	SkinAktivId = (app.currentSkin().id);
	   
	let SkinAktivPath = "";	   
	    SkinAktivPath = (app.currentSkin().path);  //  skin or Skins ; exemple :  C:\Program Files (x86)\MediaMonkey 5\Skins\SkinActiv

     //retrieve MM5 directory. Something more easy ?? 
	 var MM5Path ="";      // directory of install MM5  ; by default on Window : C:\Program Files (x86)\MediaMonkey 5
	 var isZipped = SkinAktivPath.lastIndexOf('.zip');      					// position of ".zip" in skin path
	 var lastSlash = SkinAktivPath.lastIndexOf('skin');      					// position of "skin" in skin path
	 if (lastSlash == -1 ) {lastSlash = SkinAktivPath.lastIndexOf('Skin')}; 	// if not found : position of "Skin" in skin path
	 if (lastSlash == -1 ) {MM5Path = 'C:\\Program Files (x86)\\MediaMonkey 5'}	// if not found : by default on Window
	    else {MM5Path = SkinAktivPath.substring(0,lastSlash -1 )} ;  			// path witout the last slash

	 var isZipped = SkinAktivPath.lastIndexOf('.zip');      					// position of ".zip" in skin path
	 if (isZipped == -1 ) {                                                     // on n'est pas sur zipped
	 }
	 else 
	 {messageDlg(_(`Skin ${SkinAktivId} zipped. This addon don't work completely on this skin.`), 'Warning', ['btnOK'], {defaultButton: 'btnOK'}, undefined); 
      this.state.SkinIcons = false;   // don't check 2 radiobouton
     };
     var skinIcon = pathSeparator +'skin' + pathSeparator +'icon';				//  "\skin\icon"

	//var defaultIconPath = app.getValue('defaultIconPath', 'C:\\Program Files (x86)\\MediaMonkey 5\\skin\\icon');

	var defaultIconPath = MM5Path + skinIcon ; // = 'C:\\Program Files (x86)\\MediaMonkey 5\\skin\\icon';	  

	// messageDlg(_(` MM5PATH = ${defaultIconPath}  . Verifier.`), 'Error', ['btnOK'], {defaultButton: 'btnOK'}, undefined);

    // ici on recupere le dossier des icones à parcourir	
    var DirForList = defaultIconPath ;
    var pathParcour = false;  // si on a cliqué sur parcourir
 	 
     var fs = app.filesystem;                                  
       var dir_out = SkinAktivPath;                                 
     if(fs.dirExists(SkinAktivPath + skinIcon))                       
     {                                                         
       dir_out = SkinAktivPath + skinIcon;	
     }                                                         
     else                                                      
     {  // no need to create folder : it do it when copy file                                                       
      //fs.getFolderFromString(SkinAktivPath).createFolder("\\skin\\icon");  
	  dir_out =	SkinAktivPath + skinIcon;	
     }   ;     
	 var dirsave =  this.state.IconDir;

 	var legend = _('MediaMonkey 5 use vectorials icons ; format svg.') + '\n\n' +
	 _('Double click to see greater.')  + '\n' +
	 _('Use Copy button to copy to current skin.')  + '\n' +
	 _('Use Explorer button to open directory.')  + '\n' +
     _('Use Inkscape button to modify icons.');
    qid('inIconsPane').setAttribute('data-tip', legend);

    // 3 radio boutons : rbDefaultIcons  rbSkinIcons rbCustomIcons

    // recuperation etat initial
	// coche le 1er si le 2nd est pas coché
    qid('rbDefaultIcons').controlClass.checked = (!this.state.SkinIcons);

	 if   (qid('rbDefaultIcons').controlClass.checked) 
	 { 	qid('edtIconDir').controlClass.value = defaultIconPath; 
		DirForList = defaultIconPath;
 		chargerGridView(DirForList, 'ini1');
		choix1Controles();
  	};
	
	// si le 2nd et pas 3eme 	
    if (this.state.SkinIcons && !this.state.CustomIcons )
	{qid('rbSkinIcons').controlClass.checked = true;
	    qid('edtIconDir').controlClass.value =  dir_out;
        DirForList = dir_out;
 		chargerGridView(DirForList, 'ini2');
	    choix2Controles();
			} ;
	
    // si le 3eme	
    if (this.state.SkinIcons && this.state.CustomIcons )
	{  qid('rbCustomIcons').controlClass.checked = true;
	     qid('edtIconDir').controlClass.value = this.state.IconDir;
         DirForList = this.state.IconDir;
		 //DirForList = dirsave;
 		 chargerGridView(DirForList, 'ini3');
		 choix3Controles();
		 }  ;

    // si on clique sur choix 1
    localListen(qid('rbDefaultIcons'), 'click', function () {	
		    qid('edtIconDir').controlClass.value = defaultIconPath; 
             DirForList  = defaultIconPath; 
		 	chargerGridView(DirForList, 'clic1');
		    choix1Controles();

 	 }); 
	 
	 // si on clique sur choix 2
	 localListen(qid('rbSkinIcons'), 'click', function () {	
	      qid('edtIconDir').controlClass.value =  dir_out;
          DirForList = qid('edtIconDir').controlClass.value; 
		  chargerGridView(DirForList, 'clic2');
		  choix2Controles();
	}); 
	 
	 // si on clique sur choix 3
	 localListen(qid('rbCustomIcons'), 'click', function () {
		  // si on a  cliqué sur parcourir : met celui recupere
            if (pathParcour)
	 	   {DirForList = qid('edtIconDir').controlClass.value;
	 	   }  
            else	   
		   // si on a pas cliqué sur parcourir : met celui d'origine)
	 	   {
	 		DirForList =  qid('edtIconDir').controlClass.value;
	         DirForList = dirsave;
	        qid('edtIconDir').controlClass.value = DirForList ;  // this.state.IconDir;
	        }	; 
		  chargerGridView(DirForList, 'clic3');
		  choix3Controles();
 	 });
	
	// si clique sur parcourir
    localListen(qid('btnIconDir'), 'click', function () {
    // ok but Select Folder Dlg don't stay in front view every time ! >>		 
    //       if (!checkClickTm())
    //            return;
		
 		 var  promise =   window.uitools.showSelectFolderDlg(qid('edtIconDir').controlClass.value, {modal:true});
 		 window.localPromise(promise).then(function (path) {
            if (path != '') {
                qid('edtIconDir').controlClass.value = path;
 				        DirForList = path; 
 						 pathParcour = true;
 				 		chargerGridView(DirForList, 'parcour');
            }
        });		 
    });  // clic parcourir

	
    // eviter clic trop rapide
    var lastButtonActionTime = 0;

    var checkClickTm = function () { // do not allow two clicks in 2 seconds, it could open two dialogs at once
        var tm = Date.now();
        var retval = ((tm - lastButtonActionTime) > 2000);
        if (retval)
            lastButtonActionTime = tm;
        return retval;
    };

    // si double click sur elemnt liste : 
      window.localListen(LV, 'itemdblclick', function (e) {
         if (!checkClickTm())
             return;
		 
         var fink0 = e.detail.item;
         var fname = fink0.split(pathSeparator).pop();
         var myimg = ' <img src="file:///' + fink0 + '" alt="' + fname +'" width="100" height="100"> ';
         if (fink0){
           messageDlg(_(`File`)+'\n'+ _(`${fname} : \n\n ${myimg} `), 'Information', ['btnOK'], {defaultButton: 'btnOK', title:_(`View`) }, undefined);
 		};		  
    });

    // si clique sur "Inkscape"	
	window.localListen(qid('btnIconEdit'), 'click', function () {
		if (!checkClickTm())
			return;
		//    var plugin = LV.controlClass.getItem(LV.controlClass.focusedIndex);
		//    if (plugin)
		//        plugin.showConfig();
		// mettre ds une fonction ?
		// valeur saisie  a l'installation 
		var inkspath = app.getValue('inkscapePath', 'C:\\Program Files\\Inkscape\\bin\\inkscape.exe');
		app.filesystem.fileExistsAsync(inkspath).then((exists) => {
			if (exists) {
				//  nom de ficher
				var pathSeparator = app.filesystem.getPathSeparator();
				var item = LV.controlClass.getItem(LV.controlClass.focusedIndex);
				var fname=item.split(pathSeparator).pop();
				var myimg = ' <img src="file:///' + item + '" alt="' + fname +'" width="100" height="100"> ';
				var fink = '"' + item + '"' ;
				messageDlg(_(`Edit file ${fname} with <i>Inkscape </i> ? \n\n ${myimg} `), 'Information', ['btnYes','btnNo'], {defaultButton: 'btnNo', title: _(`Edit`)+ ' in Inkscape'},
						function (result) {
						if (result.btnID === 'btnYes') {
							app.utils.shellExecute(inkspath, fink);
							}  // yes
						}      // fonction 
				);   // messageDlg
			} else {
				messageDlg('Inkscape cannot be found at: \n' + inkspath + '\n\n' + 'Please install Inkscape (click Help to download the installer) or click OK to browse for the correct path of the inkscape.exe file', 'Error', ['btnHelp', 'btnOK', 'btnCancel'], 
							{defaultButton: 'btnOK'	, title: _(`Install`)+ ' Inkskape'},
							function (result) {
								if (result.btnID === 'btnHelp') {
								window.uitools.openWeb('https://inkscape.org/');
							    } else
							if (result.btnID === 'btnOK') {
								var promise = app.utils.dialogOpenFile('', 'exe', 'Inkscape executable file (*.exe)|*.exe', 'Select Inkscape.exe', false /* not - multiselect */ );
								window.localPromise(promise).then(function (newPath) {
									if (newPath != '') {
										 app.setValue('inkscapePath', path);
									//   .execute();  relance le clic  cft exemple sur extension burn2MM4
									}
								});
							}  // btnOK
						   }
						);  // messageDlg
			}  // if exist
		});  // fileExistsAsync
	});
	
	// on clique sur explorer : ouvre la bib dans explorer 
    window.localListen(qid('btnIconExplore'), 'click', function () {
        if (!checkClickTm())
            return;
		var bibexplore = qid('edtIconDir').controlClass.value + pathSeparator;
		app.utils.openExplorerFolder( bibexplore );
    }); 
	
	
	// lien "Telecharger plus d'icones"
    window.localListen(qid('aDownloadMoreIcons'), 'click', function () {
        window.uitools.openWeb('https://iconmonstr.com/');
    });   
	
	// bouton chk  dossier recursif
    qid('chbIconCheckbox').controlClass.checked = this.state.checkboxChecked;
    var recursLegend = _('Display folder content recursively');
    qid('chbIconCheckbox').setAttribute('data-tip', recursLegend);	

    // si on clique dessus Repertoire recursif : reecrit lignes
	 localListen(qid('chbIconCheckbox'), 'click', function () {	
          DirForList = qid('edtIconDir').controlClass.value; 
		  chargerGridView(DirForList, 'recurs');
	}); 

	// on clique sur Copier  : 
    window.localListen(qid('btnIconCopy'), 'click', function () {
        if (!checkClickTm())
            return;
		var item = LV.controlClass.getItem(LV.controlClass.focusedIndex);
		var fname=item.split(pathSeparator).pop();
		var SkinAktivPath = (app.currentSkin().path);
		var fic_out =	SkinAktivPath + skinIcon + pathSeparator + fname;
		app.filesystem.fileExistsAsync(fic_out).then((exists) => {
			if (exists) {
			messageDlg(_(`Overwrite`)+'\n'+ _(`${fic_out} \n`) + _(`by`)+' : \n'+ _(` ${item} `), 'Warning', ['btnOK', 'btnCancel'], {defaultButton: 'btnCancel', title:_(`Copy`) }, 
									function (result) {
							if (result.btnID === 'btnOK') {
                                 app.filesystem.copyFileAsync(item, fic_out)
							}  // btnOK
				});// messageDlg
		    } else {
			messageDlg(_(`Copy`)+'\n'+ _(`${item} \n`) + _(`at`)+' : \n'+ _(` ${fic_out} `), 'Information', ['btnOK', 'btnCancel'], {defaultButton: 'btnCancel', title:_(`Copy`) }, 
									function (result) {
							if (result.btnID === 'btnOK') {
                                 app.filesystem.copyFileAsync(item, fic_out)
							}  // btnOK
				});// messageDlg
			}  //else
		}) ; 	// fileExistsAsync
    }); 

}

optionPanels.pnl_Layouts.subPanels.pnl_IconSheet.save = function (sett) {
	// Save the values in C:\Users\<user>\AppData\Roaming\MediaMonkey5\persistent.json
    this.state.checkboxChecked = qid('chbIconCheckbox').controlClass.checked;
	this.state.IconDir = qid('edtIconDir').controlClass.value;
    // skin icon si pas defaut
	this.state.SkinIcons =  (!qid('rbDefaultIcons').controlClass.checked);
    this.state.CustomIcons  = qid('rbCustomIcons').controlClass.checked;
	// Save the values
    app.setValue('_optionsIconScript', this.state);
}
;