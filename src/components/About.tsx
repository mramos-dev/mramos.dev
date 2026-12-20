import { Button, Classes, Dialog, DialogBody, DialogFooter } from "@blueprintjs/core";

export const About = ({ isOpen, onToggleAbout }: { isOpen: boolean; onToggleAbout: (open: boolean) => void }) => {
    const close = () => onToggleAbout(false);

    return (
        <Dialog
            className="Dialog"
            title="About this site."
            isCloseButtonShown={false}
            isOpen={isOpen}
            onClose={close}
        >
            <DialogBody>
                <p>
                    <strong>
                        This site is written in React using Blueprint as a component library and deployed using Firebase hosting.
                    </strong>
                </p>
                <p className={Classes.TEXT_MUTED}>Version {__APP_VERSION__}</p>
                <h4><a href="https://react.dev/">React</a> & <a href="https://github.com/jdecked/twemoji">Twemoji</a></h4>
                <p>Copyright 2020 Twitter, Inc and other contributors</p>
                <p>Code licensed under the MIT License: <a href="https://opensource.org/licenses/MIT">https://opensource.org/licenses/MIT</a></p>
                <p>Graphics licensed under CC-BY 4.0: <a href="https://creativecommons.org/licenses/by/4.0/">https://creativecommons.org/licenses/by/4.0/</a></p>

                <h4><a href="https://blueprintjs.com/">Blueprint</a></h4>
                <p>Licensed under <a href="https://github.com/palantir/blueprint/blob/develop/LICENSE">Apache-2.0</a></p>
            </DialogBody>
            <DialogFooter actions={<Button onClick={close}>Close</Button>} />
        </Dialog>
    );
};
