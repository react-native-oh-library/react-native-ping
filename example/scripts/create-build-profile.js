/*
 * Copyright (C) 2023 Huawei Device Co., Ltd.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

const fs = require('fs');
const JSON5 = require('json5');
const path = require('path');

function ensureEntryBuildProfile(harmonyDir) {
  const entryTemplatePath = path.join(
    harmonyDir,
    'entry',
    'build-profile.template.json5',
  );
  const entryProfilePath = path.join(
    harmonyDir,
    'entry',
    'build-profile.json5',
  );

  if (fs.existsSync(entryProfilePath)) {
    return;
  }

  if (fs.existsSync(entryTemplatePath)) {
    fs.copyFileSync(entryTemplatePath, entryProfilePath);
    return;
  }

  throw new Error(
    `Missing entry build profile. Expected ${entryProfilePath} or ${entryTemplatePath}`,
  );
}

const harmonyDir = path.join(__dirname, '..', 'harmony');
const templatePath = path.join(harmonyDir, 'build-profile.template.json5');
const existingProfilePath = path.join(harmonyDir, 'build-profile.json5');

if (fs.existsSync(existingProfilePath)) {
  let existingProfile = JSON5.parse(
    fs.readFileSync(existingProfilePath, 'utf-8'),
  );
  let template = JSON5.parse(fs.readFileSync(templatePath, 'utf-8'));
  let signingConfigs =
    existingProfile.app && existingProfile.app.signingConfigs;

  existingProfile = {...template};

  if (signingConfigs) {
    existingProfile.app.signingConfigs = signingConfigs;
  }

  fs.writeFileSync(
    existingProfilePath,
    JSON5.stringify(existingProfile, null, 2),
  );
} else {
  fs.copyFileSync(templatePath, existingProfilePath);
}

ensureEntryBuildProfile(harmonyDir);
