var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_SubcuencasMaipo_1 = new ol.format.GeoJSON();
var features_SubcuencasMaipo_1 = format_SubcuencasMaipo_1.readFeatures(json_SubcuencasMaipo_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SubcuencasMaipo_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SubcuencasMaipo_1.addFeatures(features_SubcuencasMaipo_1);
var lyr_SubcuencasMaipo_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SubcuencasMaipo_1, 
                style: style_SubcuencasMaipo_1,
                popuplayertitle: 'Subcuencas Maipo',
                interactive: true,
                title: '<img src="styles/legend/SubcuencasMaipo_1.png" /> Subcuencas Maipo'
            });
var format_ReginMetropolitana_2 = new ol.format.GeoJSON();
var features_ReginMetropolitana_2 = format_ReginMetropolitana_2.readFeatures(json_ReginMetropolitana_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ReginMetropolitana_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ReginMetropolitana_2.addFeatures(features_ReginMetropolitana_2);
var lyr_ReginMetropolitana_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ReginMetropolitana_2, 
                style: style_ReginMetropolitana_2,
                popuplayertitle: 'Región Metropolitana',
                interactive: false,
                title: '<img src="styles/legend/ReginMetropolitana_2.png" /> Región Metropolitana'
            });
var format_ComunasEHL_3 = new ol.format.GeoJSON();
var features_ComunasEHL_3 = format_ComunasEHL_3.readFeatures(json_ComunasEHL_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ComunasEHL_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ComunasEHL_3.addFeatures(features_ComunasEHL_3);
var lyr_ComunasEHL_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ComunasEHL_3, 
                style: style_ComunasEHL_3,
                popuplayertitle: 'Comunas EHL',
                interactive: true,
                title: '<img src="styles/legend/ComunasEHL_3.png" /> Comunas EHL'
            });
var format_Redhidrogrfica_4 = new ol.format.GeoJSON();
var features_Redhidrogrfica_4 = format_Redhidrogrfica_4.readFeatures(json_Redhidrogrfica_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Redhidrogrfica_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Redhidrogrfica_4.addFeatures(features_Redhidrogrfica_4);
var lyr_Redhidrogrfica_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Redhidrogrfica_4, 
                style: style_Redhidrogrfica_4,
                popuplayertitle: 'Red hidrográfica',
                interactive: true,
                title: '<img src="styles/legend/Redhidrogrfica_4.png" /> Red hidrográfica'
            });
var format_ReddeCanales_5 = new ol.format.GeoJSON();
var features_ReddeCanales_5 = format_ReddeCanales_5.readFeatures(json_ReddeCanales_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ReddeCanales_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ReddeCanales_5.addFeatures(features_ReddeCanales_5);
var lyr_ReddeCanales_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ReddeCanales_5, 
                style: style_ReddeCanales_5,
                popuplayertitle: 'Red de Canales',
                interactive: true,
                title: '<img src="styles/legend/ReddeCanales_5.png" /> Red de Canales'
            });
var format_SSRS_6 = new ol.format.GeoJSON();
var features_SSRS_6 = format_SSRS_6.readFeatures(json_SSRS_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SSRS_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SSRS_6.addFeatures(features_SSRS_6);
var lyr_SSRS_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SSRS_6, 
                style: style_SSRS_6,
                popuplayertitle: 'SSR\'S',
                interactive: true,
                title: '<img src="styles/legend/SSRS_6.png" /> SSR\'S'
            });
var group_CapasBase = new ol.layer.Group({
                                layers: [lyr_GoogleHybrid_0,lyr_SubcuencasMaipo_1,lyr_ReginMetropolitana_2,lyr_ComunasEHL_3,lyr_Redhidrogrfica_4,lyr_ReddeCanales_5,lyr_SSRS_6,],
                                fold: 'open',
                                title: 'Capas Base'});

lyr_GoogleHybrid_0.setVisible(true);lyr_SubcuencasMaipo_1.setVisible(true);lyr_ReginMetropolitana_2.setVisible(true);lyr_ComunasEHL_3.setVisible(true);lyr_Redhidrogrfica_4.setVisible(true);lyr_ReddeCanales_5.setVisible(true);lyr_SSRS_6.setVisible(true);
var layersList = [group_CapasBase];
lyr_SubcuencasMaipo_1.set('fieldAliases', {'id': 'id', 'OBJECTID': 'OBJECTID', 'ID_IDE': 'ID_IDE', 'REGION': 'REGION', 'FUENTE': 'FUENTE', 'FECHA_ACTU': 'FECHA_ACTU', 'LEVANTAMIE': 'LEVANTAMIE', 'COD_CUEN': 'COD_CUEN', 'COD_SUBC': 'COD_SUBC', 'NOM_SUBC': 'NOM_SUBC', 'COD_REGION': 'COD_REGION', 'COD_REG': 'COD_REG', });
lyr_ReginMetropolitana_2.set('fieldAliases', {'id': 'id', 'fid': 'fid', 'CUT_REG': 'CUT_REG', 'REGION': 'REGION', 'SUPERFICIE': 'SUPERFICIE', });
lyr_ComunasEHL_3.set('fieldAliases', {'id': 'id', 'fid': 'fid', 'CUT_REG': 'CUT_REG', 'CUT_PROV': 'CUT_PROV', 'CUT_COM': 'CUT_COM', 'REGION': 'REGION', 'PROVINCIA': 'PROVINCIA', 'COMUNA': 'COMUNA', 'SUPERFICIE': 'SUPERFICIE', });
lyr_Redhidrogrfica_4.set('fieldAliases', {'id': 'id', 'cod_cuen': 'cod_cuen', 'cod_subc': 'cod_subc', 'cod_ssubc': 'cod_ssubc', 'nom_cuen': 'nom_cuen', 'nom_subc': 'nom_subc', 'nom_ssubc': 'nom_ssubc', 'strahler_n': 'strahler_n', 'nombre_bcn': 'nombre_bcn', 'tipo_bcn': 'tipo_bcn', 'nombre_mop': 'nombre_mop', 'tipo_mop': 'tipo_mop', 'direccion': 'direccion', 'shape_leng': 'shape_leng', 'ident': 'ident', });
lyr_ReddeCanales_5.set('fieldAliases', {'id': 'id', 'gid': 'gid', 'codcan': 'codcan', 'nomcan': 'nomcan', 'n_acciones': 'n_acciones', 'porc_reves': 'porc_reves', 'origen': 'origen', 'fuentehid': 'fuentehid', 'tipo_canal': 'tipo_canal', 'oua': 'oua', 'oua_tipo': 'oua_tipo', 'jv': 'jv', 'ou_id': 'ou_id', 'jv_id': 'jv_id', 'f_trazado': 'f_trazado', 'f_num_acc': 'f_num_acc', 'f_orign_fh': 'f_orign_fh', 'f_revest': 'f_revest', 'f_oua': 'f_oua', });
lyr_SSRS_6.set('fieldAliases', {'id': 'id', 'ID_IDE': 'ID_IDE', 'NOMBRE': 'NOMBRE', 'MXSITEID': 'MXSITEID', 'COD_REG': 'COD_REG', 'COD_COM': 'COD_COM', 'COD_PROV': 'COD_PROV', 'REGION': 'REGION', 'PROVINCIA': 'PROVINCIA', 'COMUNA': 'COMUNA', 'FUENTE': 'FUENTE', 'FECHA_ACTU': 'FECHA_ACTU', 'LEVANTAMIE': 'LEVANTAMIE', });
lyr_SubcuencasMaipo_1.set('fieldImages', {'id': 'TextEdit', 'OBJECTID': 'TextEdit', 'ID_IDE': 'TextEdit', 'REGION': 'TextEdit', 'FUENTE': 'TextEdit', 'FECHA_ACTU': 'DateTime', 'LEVANTAMIE': 'TextEdit', 'COD_CUEN': 'TextEdit', 'COD_SUBC': 'TextEdit', 'NOM_SUBC': 'TextEdit', 'COD_REGION': 'TextEdit', 'COD_REG': 'TextEdit', });
lyr_ReginMetropolitana_2.set('fieldImages', {'id': 'TextEdit', 'fid': 'TextEdit', 'CUT_REG': 'TextEdit', 'REGION': 'TextEdit', 'SUPERFICIE': 'TextEdit', });
lyr_ComunasEHL_3.set('fieldImages', {'id': 'TextEdit', 'fid': 'TextEdit', 'CUT_REG': 'TextEdit', 'CUT_PROV': 'TextEdit', 'CUT_COM': 'TextEdit', 'REGION': 'TextEdit', 'PROVINCIA': 'TextEdit', 'COMUNA': 'TextEdit', 'SUPERFICIE': 'TextEdit', });
lyr_Redhidrogrfica_4.set('fieldImages', {'id': 'TextEdit', 'cod_cuen': 'TextEdit', 'cod_subc': 'TextEdit', 'cod_ssubc': 'TextEdit', 'nom_cuen': 'TextEdit', 'nom_subc': 'TextEdit', 'nom_ssubc': 'TextEdit', 'strahler_n': 'TextEdit', 'nombre_bcn': 'TextEdit', 'tipo_bcn': 'TextEdit', 'nombre_mop': 'TextEdit', 'tipo_mop': 'TextEdit', 'direccion': 'TextEdit', 'shape_leng': 'TextEdit', 'ident': 'TextEdit', });
lyr_ReddeCanales_5.set('fieldImages', {'id': 'TextEdit', 'gid': 'TextEdit', 'codcan': 'TextEdit', 'nomcan': 'TextEdit', 'n_acciones': 'TextEdit', 'porc_reves': 'TextEdit', 'origen': 'TextEdit', 'fuentehid': 'TextEdit', 'tipo_canal': 'TextEdit', 'oua': 'TextEdit', 'oua_tipo': 'TextEdit', 'jv': 'TextEdit', 'ou_id': 'TextEdit', 'jv_id': 'TextEdit', 'f_trazado': 'TextEdit', 'f_num_acc': 'TextEdit', 'f_orign_fh': 'TextEdit', 'f_revest': 'TextEdit', 'f_oua': 'TextEdit', });
lyr_SSRS_6.set('fieldImages', {'id': 'TextEdit', 'ID_IDE': 'TextEdit', 'NOMBRE': 'TextEdit', 'MXSITEID': 'TextEdit', 'COD_REG': 'TextEdit', 'COD_COM': 'TextEdit', 'COD_PROV': 'TextEdit', 'REGION': 'TextEdit', 'PROVINCIA': 'TextEdit', 'COMUNA': 'TextEdit', 'FUENTE': 'TextEdit', 'FECHA_ACTU': 'DateTime', 'LEVANTAMIE': 'TextEdit', });
lyr_SubcuencasMaipo_1.set('fieldLabels', {'id': 'no label', 'OBJECTID': 'no label', 'ID_IDE': 'no label', 'REGION': 'no label', 'FUENTE': 'no label', 'FECHA_ACTU': 'no label', 'LEVANTAMIE': 'no label', 'COD_CUEN': 'no label', 'COD_SUBC': 'no label', 'NOM_SUBC': 'inline label - always visible', 'COD_REGION': 'no label', 'COD_REG': 'no label', });
lyr_ReginMetropolitana_2.set('fieldLabels', {'id': 'no label', 'fid': 'no label', 'CUT_REG': 'no label', 'REGION': 'no label', 'SUPERFICIE': 'no label', });
lyr_ComunasEHL_3.set('fieldLabels', {'id': 'no label', 'fid': 'no label', 'CUT_REG': 'no label', 'CUT_PROV': 'no label', 'CUT_COM': 'no label', 'REGION': 'no label', 'PROVINCIA': 'no label', 'COMUNA': 'inline label - always visible', 'SUPERFICIE': 'no label', });
lyr_Redhidrogrfica_4.set('fieldLabels', {'id': 'no label', 'cod_cuen': 'no label', 'cod_subc': 'no label', 'cod_ssubc': 'no label', 'nom_cuen': 'no label', 'nom_subc': 'hidden field', 'nom_ssubc': 'no label', 'strahler_n': 'no label', 'nombre_bcn': 'hidden field', 'tipo_bcn': 'no label', 'nombre_mop': 'inline label - always visible', 'tipo_mop': 'no label', 'direccion': 'no label', 'shape_leng': 'no label', 'ident': 'no label', });
lyr_ReddeCanales_5.set('fieldLabels', {'id': 'no label', 'gid': 'no label', 'codcan': 'no label', 'nomcan': 'inline label - always visible', 'n_acciones': 'no label', 'porc_reves': 'no label', 'origen': 'no label', 'fuentehid': 'no label', 'tipo_canal': 'hidden field', 'oua': 'no label', 'oua_tipo': 'no label', 'jv': 'no label', 'ou_id': 'no label', 'jv_id': 'no label', 'f_trazado': 'no label', 'f_num_acc': 'no label', 'f_orign_fh': 'no label', 'f_revest': 'no label', 'f_oua': 'no label', });
lyr_SSRS_6.set('fieldLabels', {'id': 'no label', 'ID_IDE': 'no label', 'NOMBRE': 'inline label - always visible', 'MXSITEID': 'no label', 'COD_REG': 'no label', 'COD_COM': 'no label', 'COD_PROV': 'no label', 'REGION': 'no label', 'PROVINCIA': 'no label', 'COMUNA': 'inline label - always visible', 'FUENTE': 'no label', 'FECHA_ACTU': 'no label', 'LEVANTAMIE': 'no label', });
lyr_SSRS_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});