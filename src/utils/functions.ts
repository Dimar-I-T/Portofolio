export function separateAndClean(str: string, splitter: string | RegExp): string[] {
    let strArr: string[] = str.split(splitter);
    strArr = strArr.map((x: string) => x.replace(/^\s+|\s+$/gm, ''));
    strArr = strArr.filter((x: string) => x.length > 0);
    return strArr;
}

export function removeRN(str: string): string {
    return str.replace(/\r\n/g, '').replace(/^\s+|\s+$/gm, '');;
}

export function cleanDate(rawDate: Date): string {
    const month: string[] = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthNum: number = rawDate.getMonth();
    const date: string = month[monthNum] + " " + rawDate.getFullYear();
    return date;
}

export function mergeWords(str: string): string {
    return str.toLowerCase().split(' ').join('-')
}