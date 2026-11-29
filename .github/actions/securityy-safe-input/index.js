const core = require("@actions/core");
async function name() {
    try{
    const prTitle = core.getInput('pr-title');
    if (prTitle.startsWith('feat')) {
        core.info('PR is a feature ');
    } else {
        core.setFailed('Pr is not a feature');
    }

    }catch (e){
        core.setFailed(e.message);
    }
}

run();