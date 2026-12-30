/** Display legacy Office instructions without rewriting the recorded result or the conditions that resume it. */
export function recoveryLanguage(text = '') {
    return text.split(/(https?:\/\/\S+)/g).map((part, index) => index % 2 ? part : instruction(part)).join('');
}

function instruction(text: string) {
    return text
        .replace(/Review reduction refused\./g, 'The Office kept the required checks.')
        .replace(/Reconcile failed work, findings and uncertain effects before reducing review or verification/g,
            'Before reducing review or verification, check what failed, address the findings and confirm which changes went through')
        .replace(/Hours correction dispatched\. Read-back could not confirm the exact provider receipt\. Joe must review the retained evidence\./g,
            'The Office sent a correction but couldn’t confirm the new hours. Check the total on the GitHub board before making another change.')
        .replace(/Hours correction dispatched\. The local hours measurement or ledger evidence changed\. Joe must review the retained evidence\./g,
            'The Office sent a correction, then the local hours record changed. Compare the latest hours with the GitHub board before making another change.')
        .replace(/Original offline worker\/reservation requires provider and effect readback; no replay\./g,
            'Check the saved offline run and any attempted changes before continuing.')
        .replace(/\b(needs?|requires?) read-?back\b/gi, '$1 verification')
        .replace(/Time sync needs verification; no automatic retry/g, 'The recorded hours are unconfirmed. No retry is scheduled')
        .replace(/Jira time needs verification; no automatic resubmission/g, 'The Jira work log is unconfirmed. The Office won’t submit it again')
        .replace(/A ticket update could not be verified\. Read back the saved session before another instruction; the update will not be replayed\./g,
            'The reply could not confirm the result. Check the original session before requesting another change.')
        .replace(/PR is not natively linked to this exact project issue/g, 'The pull request is missing its link to this issue in GitHub')
        .replace(/\bEffect unconfirmed; read back, never resent\b/g, 'The result is unconfirmed. Check the original attempt before continuing')
        .replace(/\bNot yet read back\b/g, 'Still unconfirmed')
        .replace(/\bread back: not at target; not resent\b/gi, 'The card did not move to the expected column. The Office won’t send the move again')
        .replace(/\b(be|been|being|am|is|are|was|were) read back\b/gi, '$1 checked')
        .replace(/\b[Rr]ead back\b/g, word => word[0] === 'R' ? 'Check' : 'check')
        .replace(/\breads back\b/g, 'checks')
        .replace(/\bread-?backs?\b/gi, word => (word[0] === 'R' ? 'Check' : 'check') + (word.endsWith('s') ? 's' : ''))
        .replace(/Office artifact reconciliation required; do not rerun the plan\./g,
            'Check the saved plan files before continuing. Do not rerun the plan.')
        .replace(/Untracked source must be reconciled before copying the draft/g,
            'Check the untracked source before copying the draft')
        .replace(/\beffects require reconciliation\b/g, 'any changes still need to be checked')
        .replace(/\bOriginal effects remain uncertain\b/g, 'The original changes are still unconfirmed')
        .replace(/\bOriginal effects accounted for\./g, 'The original changes were verified.')
        .replace(/\boriginal effects reconciled only\b/gi, 'Only the original changes were checked')
        .replace(/\bnested effect unknown\b/gi, 'It is still unclear whether a step within the original run made a change')
        .replace(/\b[Rr]econciliation\b/g, word => word[0] === 'R' ? 'Verification' : 'verification')
        .replace(/\b[Rr]econcile(s|d)?\b/g, word => word.endsWith('d') ? 'checked' :
            (word[0] === 'R' ? 'Check' : 'check') + (word.endsWith('s') ? 's' : ''))
        .replace(/\b[Rr]econciling\b/g, word => word[0] === 'R' ? 'Checking' : 'checking')
        .replace(/\b(?:Effects?|(?:provider |external )effects?)\b/g, word => word.endsWith('s') ? 'changes' : 'change');
}
