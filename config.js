window.configInfo = {

    load: function (panel, addon) {
        var UI = getAllUIElements(panel);
		var inkspath = app.getValue('inkscapePath', 'C:\\Program Files\\Inkscape\\bin\\inkscape.exe');
        // var defaultpath = app.getValue('iconListingDefaultPath', 'C:\\Program Files (x86)\\MediaMonkey 5\\skin\\icon');
        UI.inkscapePath.controlClass.value = inkspath;

        localListen(UI.btnDirInk, 'click', function () {
            //window.uitools.showSelectFolderDlg(UI.btnDir.controlClass.value).then(function (path) {
            var promise = app.utils.dialogOpenFile('', 'exe', 'Inkscape executable file (*.exe)|*.exe', 'Select Inkscape.exe', false /* not - multiselect */ );
            window.localPromise(promise).then(function (newPath) {
                if (newPath != '')
                    UI.inkscapePath.controlClass.value = newPath;
            });
        });

        localListen(UI.btnGetInkscape, 'click', function () {
            window.uitools.openWeb('https://inkscape.org/');
        });
    },

    save: function (panel, addon) {
        var UI = getAllUIElements(panel);
        var path = UI.inkscapePath.controlClass.value;
        app.setValue('inkscapePath', path);
    }
}
