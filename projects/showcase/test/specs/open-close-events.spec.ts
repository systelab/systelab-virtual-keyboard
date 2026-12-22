import { Browser, ReportUtility, TestIdentification } from 'systelab-components-wdio-test';
import { ShowcasePage } from '../mapping/showcase-page';
import { VersionUtility } from '../utils/version.util';


describe("OpenCloseEvents", () => {
    beforeAll(async () => {
        await Browser.navigateToURL("/");
    });

    beforeEach(async() => {
        TestIdentification.setTmsLink("TC-OpenCloseEvents");
        TestIdentification.setDescription("Checks if the virtual keyboard emits the open and close events.");
        TestIdentification.setAppVersion(VersionUtility.getLibraryVersion());
        TestIdentification.captureEnvironment();
    });

    it("Tap on the input field", async () => {
        await ShowcasePage.get().getOpenCloseEventsField().tap();

        await ReportUtility.addExpectedResult("The open event is emitted once and the close event is not emitted", async() => {
            expect(await ShowcasePage.get().getOpenCloseEventsStatus()).toEqual('opened: 1, closed: 0');
        });
    });

    it("Tap on page background to hide virtual keyboard", async () => {
        await ShowcasePage.get().tapOnBackground();

        await ReportUtility.addExpectedResult("The close event is emitted once", async() => {
            expect(await ShowcasePage.get().getOpenCloseEventsStatus()).toEqual('opened: 1, closed: 1');
        });
    });
});
