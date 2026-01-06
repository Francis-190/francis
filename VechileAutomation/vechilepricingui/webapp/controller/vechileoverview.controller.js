sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/export/Spreadsheet",
], function (Controller, Filter, FilterOperator,Spreadsheet) {

    "use strict";

    return Controller.extend("vechilepricingui.controller.vechileoverview", {
        onInit() {
        },

onGoPress: function () {

    const oTable = this.byId("idvechileTable");
    const oBinding = oTable.getBinding("rows"); 
    // const oBinding = oTable.getBinding("items");


    const aMainFilters = [];

    const aRegionKeys = this.byId("idRegionMCB").getSelectedKeys();
    if (aRegionKeys.length) {
        aMainFilters.push(new Filter({
            filters: aRegionKeys.map(k =>
                new Filter("state", FilterOperator.EQ, k)
            ),
            and: false
        }));
    }

    const aModelKeys = this.byId("idModelMCB").getSelectedKeys();
    if (aModelKeys.length) {
        aMainFilters.push(new Filter({
            filters: aModelKeys.map(k =>
                new Filter("mtsModel", FilterOperator.EQ, k)
            ),
            and: false
        }));
    }



    // const aMtoMtsKeys = this.byId("idMtoMtsMCB").getSelectedKeys();
    // if (aMtoMtsKeys.length) {
    //     aMainFilters.push(new Filter({
    //         filters: aMtoMtsKeys.map(k =>
    //             new Filter("mtoMts", FilterOperator.EQ, k)
    //         ),
    //         and: false
    //     }));
    // }

    oBinding.filter(aMainFilters);

    oBinding.requestContexts().then(aContexts => {
        const aResults = aContexts.map(c => c.getObject());
        console.log("Filtered Table Data:", aResults);
        console.log("Total Records:", aResults.length);
    });
},

navigateToObject: function (oEvent) {

    sap.ui.core.BusyIndicator.show(0);

    console.log("navigating to next page");

    const oTable = oEvent.getSource();
    const iRowIndex = oEvent.getParameter("rowIndex");

    if (iRowIndex < 0) {
        return;
    }

    const oContext = oTable.getContextByIndex(iRowIndex);
    const oData = oContext.getObject();

    console.log("Selected Row Data:", oData);

    this.getOwnerComponent()
        .getRouter().navTo("vechileObjectpage", {ID: oData.ID});

},

onExport: function () {

    const oTable = this.byId("idvechileTable");
    const oBinding = oTable.getBinding("rows");

    if (!oBinding) {
        MessageToast.show("No data to export");
        return;
    }

    sap.ui.core.BusyIndicator.show(0);

     const iRowCount = Math.min(5, oBinding.getLength());

    oBinding.requestContexts(0, iRowCount).then((aContexts) => {

        const aData = aContexts.map(oCtx => oCtx.getObject());

        console.log("Exporting rows:", aData.length, aData);

        const oSheet = new Spreadsheet({
            workbook: {
                columns: this.createColumnConfig() 
            },
            dataSource:[{}],             
            fileName: "Vehicle_Pricing.xlsx",
            showConfirm: false
        });

        oSheet.build().finally(() => {
            oSheet.destroy();
            sap.ui.core.BusyIndicator.hide();
        });

    }).catch(err => {
        sap.ui.core.BusyIndicator.hide();
        console.error("Export failed", err);
    });
},

createColumnConfig: function () {
    return [
        {
            label: "Model",
            property: "mtsModel"
        },
        {
            label: "Region",
            property: "state"
        },
        {
            label: "Ex-Showroom Price",
            property: "exShowroomPrice",
            type: "number"
        },
        {
            label: "NSP Price",
            property: "mtsNSP",
            type: "number"
        },
        {
            label: "On Road Price",
            property: "onRoadPrice",
            type: "number"
        }
    ];
},

onExcelPress: function () {
    if (!this._oExcelDialog) {
        this._oExcelDialog = sap.ui.xmlfragment(
            "vechilepricingui.view.fragments.ExcelDialog",
            this
        );
        this.getView().addDependent(this._oExcelDialog);
    }
    this._oExcelDialog.open();
},

onCloseExcelDialog: function () {
    this._oExcelDialog.close();
},

masterdata: function(){

    if (!this._oEditDialog) {
        this._oEditDialog = sap.ui.xmlfragment(
            "vechilepricingui.view.fragments.MasterDataDialog",
            this
        );
        this.getView().addDependent(this._oEditDialog);
    }
    this._oEditDialog.open();

},

onCloseMasterDialog: function() {

    this._oEditDialog.close();
    
},

OnModelMaster: function(){

    sap.ui.core.BusyIndicator.show(0);

    this.getOwnerComponent()
        .getRouter().navTo("ModelMaster");
    
}


    });
});