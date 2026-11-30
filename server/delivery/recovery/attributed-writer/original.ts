import type { HarnessRequest } from '../../../../src/shared';

/** The independently sealed pre-acceptance evidence for the original Accessibility GH-23 worker (#930). */
export const original = Object.freeze({
    "project": "accessibility-standards",
    "repository": "JFusco/accessibility-standards",
    "key": "GH-23",
    "pr": 61,
    "job": "65adb429-9566-45ea-823d-0ed564b5927d",
    "worker": "554f7c39-674e-4a97-bf3e-ee1a0a6935cc",
    "claim": "8c160d1a-6545-4916-a32c-bc7deb37a280",
    "targetHead": "c8c2f5888c95e138d0f71f64fe1aabc6d2e69cc5",
    "oldHead": "c9c146b68db0d88dd202a96b5c7f74753fac3437",
    "head": "b7587c077c00e3627f2ff92cc247774a5d517111",
    "routeSha256": "d898482ed965b47463e8d05d5cff78a81d20d9ce25b9717757cb203c51b00ae6",
    "resultSha256": "304ddc5616b9187fcdb45dcf86eabc25972cee6cc60e7e32de728e5a0d88aaf4",
    "session": "01a22d93-f3b5-79e1-a3c2-1e7037cd09fe",
    "rootSha256": "8bcc45396ffa78364c397452fcd40b0f0923e7d4142a2dd7d3748fabda4234ec",
    "guardian": "01a22d93-f6b8-7a81-a5a0-497bc21b1745",
    "guardianSha256": "f91bef126e5fbc94231bdbed4a801c59fc945dc1d93738df6934ab0d8efa710a",
    "usage": "770b6a6d5775a9ef02f410be1bbf16b61d2935870c614756998c728991db8618",
    "cost": "1aa2ec76b96b2f863435d8ffe5b04bb88524b0577c6e9c31899e59dccbde19e5",
    "steps": "edf520376be3df7c653cadad874791fc9c27929f4cefbd33a7d296748023180d",
    "restarts": "fe2fdd56e4dcbb36cfe6d6339e4ef0d8aaafc5cff3ec6bfd01e3b39e491bf170",
    "grant": "d0ef82dc5ddb2a943c9bafb547e31d9a7b43d9cd403b5b4b5c65d6073bc8149d",
    "inputs": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
    "card": "ed00c6b73b4ca1eb116edc05852c0f67119237ab847b7918cf939f1429ac2d07",
    "stop": "b56becebbb6786947f9b2f6bf1cbb3f1ba51281caf37fd92527a7aa2feeacbda",
    "admission": "ad7521776f0f55d80548ceed1acd380a1f207efbc9f6d4dac49f7aa3ec66c86c",
    "approach": "43fb6d4104328e76286c7c3f2e9a8eefb1ef9aeaef9569034352af3cf6b548ba",
    "relatedEffects": "ee6d919ed971f87f9ca481c86c2c3ddc02d41e92994961210ad2b76016fb0ba1",
    "effects": "6dca20dae4acb340f47fe5022a1e6b76d8c424cf7d636de2c9d32d0e54640b5c",
    "files": {
        "execution-completion.json": "1517d4ff455582ba9368420c62b0888305b4b39e810c2e27aae9a05535583695",
        "result.json": "d9012472a34b9d62b7928c004e4e5f8b535ffbc1d24fa25efa2483406eff6452",
        "assignment.json": "3210640e1d17a8dcec9b899eb40fab66ff4c5be123250a1ffde6fda739fa9314",
        "assignment-identity.json": "4b5c912ba090ee72625f87f87d519149ed27dee768eb4dc8f6ce11411dff0cb8",
        "provider.json": "75cf02353342f6276a2b0b14bbc7b2ffbecd80e97109cabf462f2dcdda503a5c",
        "capabilities.json": "b7b8d471429d3cf4a2cf552168c23fee93b30f8e494b84ccf0b48666a23c57d8"
    }
});

export function attributedRequest(project: string, request: Pick<HarnessRequest,'action' | 'key' | 'head'>) {
    return project === original.project && request.action === 'reconcile-base-update' && request.key === original.key && request.head === original.worker;
}
