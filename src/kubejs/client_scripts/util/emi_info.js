const EMI_DARK_TAGS = /<(\/?)(keyword|named|magic|curse|positive|nature|aqua|property|warning|blood|flame|fire|wind|poison)>/g

function addEmiInfo(event, key, text) {
    event.add(`milf.emi_info.${key}`, text.replace(EMI_DARK_TAGS, "<$1emi_$2>"))
}
