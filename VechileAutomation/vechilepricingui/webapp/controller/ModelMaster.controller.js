sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("vechilepricingui.controller.ModelMaster", {

        onInit: function () {
            sap.ui.core.BusyIndicator.hide();
        },

        /* ========================= */
        /* ADD ROW (OData way)       */
        /* ========================= */
        onAddRow: function () {
            const oModel = this.getView().getModel();

            // Create transient (unsaved) row
            oModel.createEntry("/ModelMaster", {
                properties: {
                    modelCode: "",       // non-editable (backend may fill)
                    cc: "",              // non-editable
                    description: "",
                    modelFamily: "",
                    umo: "",
                    dealerMargin: "",
                    MIYmarkup: ""
                }
            });

            MessageToast.show("New row added");
        },

        /* ========================= */
        /* SAVE (Batch)              */
        /* ========================= */
        onSave: function () {
            const oModel = this.getView().getModel();

            if (!oModel.hasPendingChanges()) {
                MessageToast.show("No changes to save");
                return;
            }

            sap.ui.core.BusyIndicator.show();

            oModel.submitChanges({
                success: function () {
                    sap.ui.core.BusyIndicator.hide();
                    MessageToast.show("Saved successfully");
                },
                error: function () {
                    sap.ui.core.BusyIndicator.hide();
                    MessageBox.error("Save failed");
                }
            });
        },

        /* ========================= */
        /* BACK NAV                  */
        /* ========================= */
        onNavBack: function () {
            const oModel = this.getView().getModel();

            if (oModel.hasPendingChanges()) {
                MessageBox.confirm(
                    "You have unsaved changes. Do you want to leave?",
                    {
                        onClose: function (sAction) {
                            if (sAction === MessageBox.Action.OK) {
                                oModel.resetChanges();
                                history.back();
                            }
                        }
                    }
                );
            } else {
                history.back();
            }
        }

    });
});
