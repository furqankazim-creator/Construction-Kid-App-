export type ThemeMode='light'|'dark'|'system';
export const lightPalette={
 cream:'#F2F6FA',card:'#FFFFFF',orange:'#F5821F',ink:'#2D2A4A',soft:'#5A567A',teal:'#009485',line:'#DDE5EE',pale:'#FFF3DF',blue:'#4D96FF',
 hero:'#EAF1F8',action:'#C55B05',onAction:'#FFFFFF',subheading:'#A8520B',star:'#956300',track:'#FDEBD3',selected:'#FFF6E8',success:'#E9FFF7',successBorder:'#BDE5DA',mission:'#E6F8F4',
 muted:'#65718A',input:'#F8FAFC',placeholder:'#777B90',tag:'#506079',scene:'#D7E5F0',divider:'#E8EDF2',preview:'#EFF8F5',choice:'#F0FAF7',radio:'#BDCAD6',selection:'#FFF7ED'
};
export type Palette=typeof lightPalette;
export const darkPalette:Palette={
 cream:'#101827',card:'#1B2639',orange:'#FFAA59',ink:'#F0F4FC',soft:'#B8C4D9',teal:'#62DCC7',line:'#35445D',pale:'#372C24',blue:'#82B3FF',
 hero:'#202F46',action:'#C55B05',onAction:'#FFFFFF',subheading:'#FFB574',star:'#FFDC80',track:'#3A3028',selected:'#3A3028',success:'#173C32',successBorder:'#386152',mission:'#19372F',
 muted:'#AFBED4',input:'#142034',placeholder:'#9CAAC2',tag:'#BDCAE0',scene:'#304762',divider:'#344158',preview:'#193A31',choice:'#17382F',radio:'#71849F',selection:'#3A3028'
};
export function resolveTheme(mode:ThemeMode,systemTheme:string|null|undefined){return mode==='dark'||mode==='system'&&systemTheme==='dark'}
