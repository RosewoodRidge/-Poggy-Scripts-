fx_version 'cerulean'
game 'rdr3'
rdr3_warning 'I acknowledge that this is a prerelease build of RedM, and I am aware my resources *will* become incompatible once RedM ships.'
lua54 'yes'

poggy_id 'poggy_screens_props'
author 'Poggy'
description 'Poggy Screens props - the screens Poggy Screens draws on, with their boards, frames, posts and lamps.'
version '0.4.0'
-- Portrait, square and banner faces show a piece of their render target cut to their own shape,
-- so words keep their shape. Poggy Screens 0.5.0+ draws into that piece when it sees this line.
poggy_screens_windows 'yes'

files {
    'stream/poggy_screens_props.ytyp',
}

data_file 'DLC_ITYP_REQUEST' 'stream/poggy_screens_props.ytyp'

dependency '/assetpacks'
dependency '/assetpacks-redm'