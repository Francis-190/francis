sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("vechilepricingui.controller.vechileObjectPage", {

        onInit: function () {

            this.getOwnerComponent()
                .getRouter()
                .getRoute("vechileObjectpage")
                .attachPatternMatched(this._onMatched, this);
        },

        _onMatched: function (oEvent) {

            const sID = oEvent.getParameter("arguments").ID;

            console.log("Object Page ID:", sID);

            this.getView().bindElement({
                path: `/BikePricing(${sID})`
            });

            sap.ui.core.BusyIndicator.hide();
        }
    });
});
