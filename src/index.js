"use strict";

import React from 'react';
import Base from "@flownet/form-node-core/dist/zero";

import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

export default (props) => {
    return (
        <Base {...props}>
            <Box sx={{ width: '100%' }}>
                <LinearProgress />
            </Box>
        </Base>
    );
}